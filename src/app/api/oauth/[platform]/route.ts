import { NextRequest, NextResponse } from "next/server";
import { getPlatformOAuth, buildAuthorizationUrl, generateState, generatePKCEVerifier, PlatformOAuth } from "@/services/social/oauth";

function getOrigin(req: NextRequest): string {
  const forwardedHost = req.headers.get("x-forwarded-host");
  const forwardedProto = req.headers.get("x-forwarded-proto") || "https";
  if (forwardedHost) {
    return `${forwardedProto}://${forwardedHost.split(",")[0].trim()}`;
  }
  return process.env.PUBLIC_URL || req.nextUrl.origin;
}

const platformEnvVarDocs: Record<string, { clientId: string; clientSecret: string; guide: string }> = {
  instagram: {
    clientId: "FACEBOOK_CLIENT_ID",
    clientSecret: "FACEBOOK_CLIENT_SECRET",
    guide: "Create a Facebook App at https://developers.facebook.com, add Instagram API, then set FACEBOOK_CLIENT_ID and FACEBOOK_CLIENT_SECRET in your .env file. Also add this callback URL: {origin}/api/oauth/instagram/callback",
  },
  facebook: {
    clientId: "FACEBOOK_CLIENT_ID",
    clientSecret: "FACEBOOK_CLIENT_SECRET",
    guide: "Set FACEBOOK_CLIENT_ID and FACEBOOK_CLIENT_SECRET in your .env file. Add this callback URL: {origin}/api/oauth/facebook/callback",
  },
  twitter: {
    clientId: "TWITTER_CLIENT_ID",
    clientSecret: "TWITTER_CLIENT_SECRET",
    guide: "Create a Twitter/X Developer App at https://developer.twitter.com, set TWITTER_CLIENT_ID and TWITTER_CLIENT_SECRET in your .env file. Add this callback URL: {origin}/api/oauth/twitter/callback",
  },
  linkedin: {
    clientId: "LINKEDIN_CLIENT_ID",
    clientSecret: "LINKEDIN_CLIENT_SECRET",
    guide: "Create a LinkedIn App at https://www.linkedin.com/developers, set LINKEDIN_CLIENT_ID and LINKEDIN_CLIENT_SECRET in your .env file. Add this callback URL: {origin}/api/oauth/linkedin/callback",
  },
  tiktok: {
    clientId: "TIKTOK_CLIENT_KEY",
    clientSecret: "TIKTOK_CLIENT_SECRET",
    guide: "Create a TikTok Developer App at https://developers.tiktok.com, set TIKTOK_CLIENT_KEY and TIKTOK_CLIENT_SECRET in your .env file. Add this callback URL: {origin}/api/oauth/tiktok/callback",
  },
  youtube: {
    clientId: "GOOGLE_CLIENT_ID",
    clientSecret: "GOOGLE_CLIENT_SECRET",
    guide: "Create a Google Cloud project at https://console.cloud.google.com, enable YouTube API, set GOOGLE_CLIENT_ID and GOOGLE_CLIENT_SECRET in your .env file. Add this callback URL: {origin}/api/oauth/youtube/callback",
  },
};

export async function GET(req: NextRequest, { params }: { params: Promise<{ platform: string }> }) {
  const { platform } = await params;
  const config: PlatformOAuth | undefined = getPlatformOAuth(platform);

  if (!config) {
    return NextResponse.json({ error: `Unknown platform: ${platform}` }, { status: 400 });
  }

  if (config.support === "manual") {
    return NextResponse.json({
      support: "manual",
      note: config.manualNote,
      platform,
    });
  }

  if (config.support === "oauth1") {
    return NextResponse.json({
      support: "oauth1",
      note: config.manualNote,
      platform,
    });
  }

  if (config.oauth) {
    const clientId = typeof config.oauth.clientId === "function" ? config.oauth.clientId() : config.oauth.clientId;
    if (!clientId) {
      const docs = platformEnvVarDocs[platform];
      const origin = getOrigin(req);
      const guide = docs
        ? docs.guide.replace(/\{origin\}/g, origin)
        : `Set the ${platform.toUpperCase()}_CLIENT_ID environment variable in your .env file to connect ${platform}.`;
      return NextResponse.json({
        support: "oauth2",
        error: "not_configured",
        message: `${platform.charAt(0).toUpperCase() + platform.slice(1)} API credentials are not configured.`,
        guide,
        platform,
      });
    }
  }

  const origin = getOrigin(req);
  const redirectUri = `${origin}/api/oauth/${platform}/callback`;
  const state = generateState();
  const codeVerifier = config.oauth?.usePKCE ? generatePKCEVerifier() : undefined;

  const authUrl = buildAuthorizationUrl(platform, redirectUri, state, codeVerifier);

  if (!authUrl) {
    return NextResponse.json({ error: "Failed to build authorization URL" }, { status: 500 });
  }

  const response = NextResponse.json({
    support: "oauth2",
    authUrl,
    state,
    platform,
  });

  response.cookies.set("oauth_state", state, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 300,
  });

  if (codeVerifier) {
    response.cookies.set("oauth_code_verifier", codeVerifier, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 300,
    });
  }

  return response;
}
