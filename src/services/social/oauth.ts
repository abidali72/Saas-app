import { createHash, randomBytes } from "crypto";

export interface OAuthConfig {
  authorizeUrl: string;
  tokenUrl: string;
  scopes: string[];
  clientId: (() => string) | string;
  extraParams?: Record<string, string>;
  usePKCE: boolean;
  tokenHeaders?: Record<string, string>;
  tokenBodyTransform?: (body: Record<string, string>) => Record<string, string>;
}

export type OAuthSupport = "oauth2" | "oauth1" | "manual";

export interface PlatformOAuth {
  support: OAuthSupport;
  oauth?: OAuthConfig;
  manualNote?: string;
}

export function generatePKCEVerifier(): string {
  return randomBytes(32)
    .toString("base64")
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=/g, "");
}

export function generatePKCEChallenge(verifier: string): string {
  return createHash("sha256")
    .update(verifier)
    .digest("base64")
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=/g, "");
}

export function generateState(): string {
  return randomBytes(16).toString("hex");
}

const platformOAuthConfigs: Record<string, PlatformOAuth> = {
  facebook: {
    support: "oauth2",
    oauth: {
      authorizeUrl: "https://www.facebook.com/v19.0/dialog/oauth",
      tokenUrl: "https://graph.facebook.com/v19.0/oauth/access_token",
      scopes: ["pages_manage_posts", "pages_read_engagement", "pages_show_list", "instagram_basic", "instagram_content_publish"],
      clientId: () => process.env.FACEBOOK_CLIENT_ID || "",
      usePKCE: false,
      extraParams: { response_type: "code" },
    },
  },
  instagram: {
    support: "oauth2",
    oauth: {
      authorizeUrl: "https://www.facebook.com/v22.0/dialog/oauth",
      tokenUrl: "https://graph.facebook.com/v22.0/oauth/access_token",
      scopes: ["pages_show_list", "instagram_basic", "instagram_content_publish", "pages_read_engagement"],
      clientId: () => process.env.FACEBOOK_CLIENT_ID || "",
      usePKCE: false,
      extraParams: { response_type: "code" },
      tokenBodyTransform: (body) => {
        const fbSecret = process.env.FACEBOOK_CLIENT_SECRET || "";
        return { ...body, client_secret: fbSecret };
      },
    },
  },
  twitter: {
    support: "oauth2",
    oauth: {
      authorizeUrl: "https://twitter.com/i/oauth2/authorize",
      tokenUrl: "https://api.twitter.com/2/oauth2/token",
      scopes: ["tweet.read", "tweet.write", "users.read", "offline.access"],
      clientId: () => process.env.TWITTER_CLIENT_ID || "",
      usePKCE: true,
    },
  },
  linkedin: {
    support: "oauth2",
    oauth: {
      authorizeUrl: "https://www.linkedin.com/oauth/v2/authorization",
      tokenUrl: "https://www.linkedin.com/oauth/v2/accessToken",
      scopes: ["openid", "profile", "email", "w_member_social"],
      clientId: () => process.env.LINKEDIN_CLIENT_ID || "",
      usePKCE: false,
      extraParams: { response_type: "code" },
    },
  },
  tiktok: {
    support: "oauth2",
    oauth: {
      authorizeUrl: "https://www.tiktok.com/v2/auth/authorize/",
      tokenUrl: "https://open.tiktokapis.com/v2/oauth/token/",
      scopes: ["user.info.basic", "video.publish", "video.upload"],
      clientId: () => process.env.TIKTOK_CLIENT_KEY || "",
      usePKCE: true,
    },
  },
  youtube: {
    support: "oauth2",
    oauth: {
      authorizeUrl: "https://accounts.google.com/o/oauth2/v2/auth",
      tokenUrl: "https://oauth2.googleapis.com/token",
      scopes: ["https://www.googleapis.com/auth/youtube.upload", "https://www.googleapis.com/auth/youtube.readonly"],
      clientId: () => process.env.GOOGLE_CLIENT_ID || "",
      usePKCE: true,
    },
  },
  pinterest: {
    support: "oauth2",
    oauth: {
      authorizeUrl: "https://www.pinterest.com/oauth/",
      tokenUrl: "https://api.pinterest.com/v5/oauth/token",
      scopes: ["pins:read", "pins:write", "boards:read", "boards:write"],
      clientId: () => process.env.PINTEREST_CLIENT_ID || "",
      usePKCE: true,
    },
  },
  snapchat: {
    support: "oauth2",
    oauth: {
      authorizeUrl: "https://accounts.snapchat.com/login/oauth2/authorize",
      tokenUrl: "https://accounts.snapchat.com/login/oauth2/access_token",
      scopes: ["snapchat-marketing-api"],
      clientId: () => process.env.SNAPCHAT_CLIENT_ID || "",
      usePKCE: true,
    },
  },
  threads: {
    support: "oauth2",
    oauth: {
      authorizeUrl: "https://www.threads.net/oauth/authorize",
      tokenUrl: "https://graph.threads.net/oauth/access_token",
      scopes: ["threads_basic", "threads_content_publish"],
      clientId: () => process.env.THREADS_CLIENT_ID || "",
      usePKCE: false,
      extraParams: { response_type: "code" },
    },
  },
  reddit: {
    support: "oauth2",
    oauth: {
      authorizeUrl: "https://www.reddit.com/api/v1/authorize",
      tokenUrl: "https://www.reddit.com/api/v1/access_token",
      scopes: ["identity", "submit", "edit", "read"],
      clientId: () => process.env.REDDIT_CLIENT_ID || "",
      usePKCE: false,
      extraParams: { response_type: "code", duration: "permanent" },
      tokenHeaders: { Authorization: `Basic ${Buffer.from(`${process.env.REDDIT_CLIENT_ID || ""}:${process.env.REDDIT_CLIENT_SECRET || ""}`).toString("base64")}` },
    },
  },
  tumblr: {
    support: "oauth2",
    oauth: {
      authorizeUrl: "https://www.tumblr.com/oauth2/authorize",
      tokenUrl: "https://api.tumblr.com/v2/oauth2/token",
      scopes: ["write", "read"],
      clientId: () => process.env.TUMBLR_CLIENT_ID || "",
      usePKCE: true,
    },
  },
  vimeo: {
    support: "oauth2",
    oauth: {
      authorizeUrl: "https://api.vimeo.com/oauth/authorize",
      tokenUrl: "https://api.vimeo.com/oauth/access_token",
      scopes: ["public", "upload", "edit", "private"],
      clientId: () => process.env.VIMEO_CLIENT_ID || "",
      usePKCE: false,
      extraParams: { response_type: "code" },
    },
  },
  dailymotion: {
    support: "oauth2",
    oauth: {
      authorizeUrl: "https://www.dailymotion.com/oauth/authorize",
      tokenUrl: "https://api.dailymotion.com/oauth/token",
      scopes: ["manage_videos", "userinfo"],
      clientId: () => process.env.DAILYMOTION_CLIENT_ID || "",
      usePKCE: true,
    },
  },
  behance: {
    support: "oauth2",
    oauth: {
      authorizeUrl: "https://www.behance.net/v2/oauth/authenticate",
      tokenUrl: "https://www.behance.net/v2/oauth/token",
      scopes: ["activity_read"],
      clientId: () => process.env.BEHANCE_CLIENT_ID || "",
      usePKCE: false,
      extraParams: { response_type: "code" },
    },
  },
  dribbble: {
    support: "oauth2",
    oauth: {
      authorizeUrl: "https://dribbble.com/oauth/authorize",
      tokenUrl: "https://dribbble.com/oauth/token",
      scopes: ["public", "write", "upload"],
      clientId: () => process.env.DRIBBBLE_CLIENT_ID || "",
      usePKCE: false,
      extraParams: { response_type: "code" },
    },
  },
  medium: {
    support: "oauth2",
    oauth: {
      authorizeUrl: "https://medium.com/m/oauth/authorize",
      tokenUrl: "https://api.medium.com/v1/tokens",
      scopes: ["basicProfile", "publishPost", "uploadImage"],
      clientId: () => process.env.MEDIUM_CLIENT_ID || "",
      usePKCE: false,
      extraParams: { response_type: "code" },
    },
  },
  imgur: {
    support: "oauth2",
    oauth: {
      authorizeUrl: "https://api.imgur.com/oauth2/authorize",
      tokenUrl: "https://api.imgur.com/oauth2/token",
      scopes: [],
      clientId: () => process.env.IMGUR_CLIENT_ID || "",
      usePKCE: false,
      extraParams: { response_type: "token" },
    },
  },
  flickr: {
    support: "oauth1",
    manualNote: "Flickr uses OAuth 1.0a — configure API keys in Settings > API Keys to enable posting.",
  },
  "9gag": {
    support: "manual",
    manualNote: "9GAG has no public API. Posts to 9GAG must be done manually. We provide a notification with the content and link.",
  },
  rumble: {
    support: "manual",
    manualNote: "Rumble has no public API. Posts to Rumble must be done manually. We provide a notification with the content and link.",
  },
};

export function getPlatformOAuth(platformId: string): PlatformOAuth | undefined {
  return platformOAuthConfigs[platformId];
}

export function buildAuthorizationUrl(
  platformId: string,
  redirectUri: string,
  state: string,
  codeVerifier?: string
): string | null {
  const config = platformOAuthConfigs[platformId];
  if (!config || config.support !== "oauth2" || !config.oauth) return null;

  const oauth = config.oauth;
  const clientId = typeof oauth.clientId === "function" ? oauth.clientId() : oauth.clientId;

  const params = new URLSearchParams({
    client_id: clientId,
    redirect_uri: redirectUri,
    state,
    ...oauth.extraParams,
  });

  if (oauth.scopes.length > 0) {
    params.set("scope", oauth.scopes.join(" "));
  }

  if (oauth.usePKCE && codeVerifier) {
    params.set("code_challenge", generatePKCEChallenge(codeVerifier));
    params.set("code_challenge_method", "S256");
  }

  return `${oauth.authorizeUrl}?${params.toString()}`;
}

export function getScopesForPlatform(platformId: string): string[] {
  return platformOAuthConfigs[platformId]?.oauth?.scopes ?? [];
}
