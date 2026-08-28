export type PlatformId = "facebook" | "instagram" | "twitter" | "linkedin" | "tiktok" | "youtube" | "pinterest" | "snapchat" | "threads" | "reddit" | "tumblr" | "vimeo" | "dailymotion" | "behance" | "dribbble" | "medium" | "imgur" | "9gag" | "flickr" | "rumble";

export interface Platform {
  id: PlatformId;
  name: string;
  color: string;
  icon: string;
}

export interface SocialAccount {
  id: string;
  platform: PlatformId;
  username?: string;
  displayName?: string;
  avatarUrl?: string;
  status: "connected" | "expired" | "error";
  createdAt: Date;
}
