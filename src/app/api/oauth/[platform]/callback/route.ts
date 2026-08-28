import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { getPlatformOAuth } from "@/services/social/oauth";

async function exchangeCodeForToken(
  platform: string,
  code: string,
  redirectUri: string,
  codeVerifier?: string
): Promise<{ accessToken: string; refreshToken?: string; expiresAt?: number } | null> {
  const config = getPlatformOAuth(platform);
  if (!config?.oauth) return null;

  const oauth = config.oauth;
  const clientId = typeof oauth.clientId === "function" ? oauth.clientId() : oauth.clientId;

  const body: Record<string, string> = {
    client_id: clientId,
    redirect_uri: redirectUri,
    code,
    grant_type: "authorization_code",
  };

  if (oauth.usePKCE && codeVerifier) {
    body.code_verifier = codeVerifier;
  } else {
    body.client_secret = process.env[`${platform.toUpperCase()}_CLIENT_SECRET`] || "";
  }

  const finalBody = oauth.tokenBodyTransform ? oauth.tokenBodyTransform(body) : body;

  const headers: Record<string, string> = {
    "Content-Type": "application/x-www-form-urlencoded",
    ...oauth.tokenHeaders,
  };

  try {
    const res = await fetch(oauth.tokenUrl, {
      method: "POST",
      headers,
      body: new URLSearchParams(finalBody).toString(),
    });

    if (!res.ok) {
      const text = await res.text();
      console.error(`Token exchange failed for ${platform}:`, text);
      return null;
    }

    const data = await res.json();
    return {
      accessToken: data.access_token,
      refreshToken: data.refresh_token,
      expiresAt: data.expires_in ? Math.floor(Date.now() / 1000) + data.expires_in : undefined,
    };
  } catch (err) {
    console.error(`Token exchange error for ${platform}:`, err);
    return null;
  }
}

async function fetchUserInfo(
  platform: string,
  accessToken: string
): Promise<{ username?: string; displayName?: string; avatarUrl?: string; accountId?: string } | null> {
  const userInfoEndpoints: Record<string, { url: string; mapper: (data: any, token?: string) => any }> = {
    facebook: {
      url: "https://graph.facebook.com/v22.0/me?fields=id,name,picture.type(large)",
      mapper: (d: any) => ({ username: d.id, displayName: d.name, avatarUrl: d.picture?.data?.url, accountId: d.id }),
    },
    instagram: {
      url: "https://graph.facebook.com/v22.0/me?fields=id,name",
      mapper: async (d: any, token?: string) => {
        const pagesRes = await fetch(`https://graph.facebook.com/v22.0/me/accounts?fields=id,name,instagram_business_account&access_token=${token}`);
        const pages = await pagesRes.json();
        const igPage = pages.data?.find((p: any) => p.instagram_business_account);
        if (igPage?.instagram_business_account) {
          const igRes = await fetch(`https://graph.facebook.com/v22.0/${igPage.instagram_business_account.id}?fields=username,name&access_token=${token}`);
          const igData = await igRes.json();
          return { username: igData.username || igData.name, displayName: igData.name, accountId: igPage.instagram_business_account.id };
        }
        return { username: d.id, displayName: d.name, accountId: d.id };
      },
    },
    twitter: {
      url: "https://api.twitter.com/2/users/me?user.fields=profile_image_url",
      mapper: (d: any) => ({ username: d.data?.username, displayName: d.data?.name, avatarUrl: d.data?.profile_image_url, accountId: d.data?.id }),
    },
    linkedin: {
      url: "https://api.linkedin.com/v2/userinfo",
      mapper: (d: any) => ({ username: d.sub, displayName: d.name, avatarUrl: d.picture, accountId: d.sub }),
    },
    tiktok: {
      url: "https://open.tiktokapis.com/v2/user/info/?fields=display_name,username,avatar_url",
      mapper: (d: any) => ({ username: d.data?.user?.username, displayName: d.data?.user?.display_name, avatarUrl: d.data?.user?.avatar_url, accountId: d.data?.user?.username }),
    },
    youtube: {
      url: "https://www.googleapis.com/youtube/v3/channels?part=snippet&mine=true",
      mapper: (d: any) => ({ username: d.items?.[0]?.snippet?.customUrl, displayName: d.items?.[0]?.snippet?.title, avatarUrl: d.items?.[0]?.snippet?.thumbnails?.default?.url, accountId: d.items?.[0]?.id }),
    },
    pinterest: {
      url: "https://api.pinterest.com/v5/user_account",
      mapper: (d: any) => ({ username: d.username, displayName: d.full_name, avatarUrl: d.profile_image, accountId: d.username }),
    },
    threads: {
      url: "https://graph.threads.net/v1.0/me?fields=id,name,username",
      mapper: (d: any) => ({ username: d.username, displayName: d.name, accountId: d.id }),
    },
    reddit: {
      url: "https://oauth.reddit.com/api/v1/me",
      mapper: (d: any) => ({ username: d.name, displayName: d.name, accountId: d.id }),
    },
    tumblr: {
      url: "https://api.tumblr.com/v2/user/info",
      mapper: (d: any) => ({ username: d.response?.user?.name, displayName: d.response?.user?.name, accountId: d.response?.user?.name }),
    },
  };

  const endpoint = userInfoEndpoints[platform];
  if (!endpoint) {
    return { username: `user_${platform}`, displayName: platform.charAt(0).toUpperCase() + platform.slice(1) };
  }

  try {
    const url = endpoint.url;
    const res = await fetch(url, {
      headers: { Authorization: `Bearer ${accessToken}` },
    });
    if (!res.ok) return null;
    const data = await res.json();
    const result = endpoint.mapper(data, accessToken);
    return result instanceof Promise ? await result : result;
  } catch (err) {
    console.error(`User info fetch error for ${platform}:`, err);
    return null;
  }
}

function getOrigin(req: NextRequest): string {
  const forwardedHost = req.headers.get("x-forwarded-host");
  const forwardedProto = req.headers.get("x-forwarded-proto") || "https";
  if (forwardedHost) {
    return `${forwardedProto}://${forwardedHost.split(",")[0].trim()}`;
  }
  return process.env.PUBLIC_URL || req.nextUrl.origin;
}

export async function GET(req: NextRequest, { params }: { params: Promise<{ platform: string }> }) {
  const { platform } = await params;
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.redirect(new URL("/dashboard", req.url));
  }

  const code = req.nextUrl.searchParams.get("code");
  const state = req.nextUrl.searchParams.get("state");
  const error = req.nextUrl.searchParams.get("error");

  const storedState = req.cookies.get("oauth_state")?.value;
  const codeVerifier = req.cookies.get("oauth_code_verifier")?.value;

  if (error) {
    const errorUrl = new URL("/accounts", req.url);
    errorUrl.searchParams.set("oauth_error", error);
    return NextResponse.redirect(errorUrl);
  }

  if (!code) {
    const errorUrl = new URL("/accounts", req.url);
    errorUrl.searchParams.set("oauth_error", "no_code");
    return NextResponse.redirect(errorUrl);
  }

  if (state && storedState && state !== storedState) {
    const errorUrl = new URL("/accounts", req.url);
    errorUrl.searchParams.set("oauth_error", "state_mismatch");
    return NextResponse.redirect(errorUrl);
  }

  const origin = getOrigin(req);
  const redirectUri = `${origin}/api/oauth/${platform}/callback`;
  const tokenData = await exchangeCodeForToken(platform, code, redirectUri, codeVerifier);

  if (!tokenData) {
    const errorUrl = new URL("/accounts", req.url);
    errorUrl.searchParams.set("oauth_error", "token_exchange_failed");
    return NextResponse.redirect(errorUrl);
  }

  const userInfo = await fetchUserInfo(platform, tokenData.accessToken);

  const existing = await prisma.socialAccount.findUnique({
    where: { platform_userId: { platform, userId: session.user.id } },
  });

  if (existing) {
    await prisma.socialAccount.update({
      where: { id: existing.id },
      data: {
        accessToken: tokenData.accessToken,
        refreshToken: tokenData.refreshToken,
        tokenExpiresAt: tokenData.expiresAt ? new Date(tokenData.expiresAt * 1000) : null,
        username: userInfo?.username ?? existing.username,
        displayName: userInfo?.displayName ?? existing.displayName,
        avatarUrl: userInfo?.avatarUrl ?? existing.avatarUrl,
        accountId: userInfo?.accountId ?? existing.accountId,
        status: "connected",
      },
    });
  } else {
    await prisma.socialAccount.create({
      data: {
        platform,
        userId: session.user.id,
        accessToken: tokenData.accessToken,
        refreshToken: tokenData.refreshToken,
        tokenExpiresAt: tokenData.expiresAt ? new Date(tokenData.expiresAt * 1000) : null,
        username: userInfo?.username,
        displayName: userInfo?.displayName,
        avatarUrl: userInfo?.avatarUrl,
        accountId: userInfo?.accountId,
        status: "connected",
      },
    });
  }

  const response = NextResponse.redirect(new URL("/accounts?oauth=success", req.url));

  response.cookies.set("oauth_state", "", { httpOnly: true, maxAge: 0, path: "/" });
  response.cookies.set("oauth_code_verifier", "", { httpOnly: true, maxAge: 0, path: "/" });

  return response;
}
