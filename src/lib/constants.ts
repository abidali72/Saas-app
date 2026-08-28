export const PLATFORMS = [
  { id: "facebook", name: "Facebook", color: "#1877F2", icon: "facebook" },
  { id: "instagram", name: "Instagram", color: "#E4405F", icon: "instagram" },
  { id: "twitter", name: "X (Twitter)", color: "#000000", icon: "twitter" },
  { id: "linkedin", name: "LinkedIn", color: "#0A66C2", icon: "linkedin" },
  { id: "tiktok", name: "TikTok", color: "#000000", icon: "tiktok" },
  { id: "youtube", name: "YouTube", color: "#FF0000", icon: "youtube" },
  { id: "pinterest", name: "Pinterest", color: "#BD081C", icon: "pinterest" },
  { id: "snapchat", name: "Snapchat", color: "#FFFC00", icon: "snapchat" },
  { id: "threads", name: "Threads", color: "#000000", icon: "threads" },
  { id: "reddit", name: "Reddit", color: "#FF4500", icon: "reddit" },
  { id: "tumblr", name: "Tumblr", color: "#35465C", icon: "tumblr" },
  { id: "vimeo", name: "Vimeo", color: "#1AB7EA", icon: "vimeo" },
  { id: "dailymotion", name: "Dailymotion", color: "#0D0D0D", icon: "dailymotion" },
  { id: "behance", name: "Behance", color: "#1769FF", icon: "behance" },
  { id: "dribbble", name: "Dribbble", color: "#EA4C89", icon: "dribbble" },
  { id: "medium", name: "Medium", color: "#000000", icon: "medium" },
  { id: "imgur", name: "Imgur", color: "#1BB76E", icon: "imgur" },
  { id: "9gag", name: "9GAG", color: "#000000", icon: "9gag" },
  { id: "flickr", name: "Flickr", color: "#0063DC", icon: "flickr" },
  { id: "rumble", name: "Rumble", color: "#85C742", icon: "rumble" },
] as const;

export type PlatformId = (typeof PLATFORMS)[number]["id"];

export const PLATFORM_CHAR_LIMITS: Record<PlatformId, number> = {
  facebook: 63206,
  instagram: 2200,
  twitter: 280,
  linkedin: 3000,
  tiktok: 150,
  youtube: 5000,
  pinterest: 500,
  snapchat: 250,
  threads: 500,
  reddit: 40000,
  tumblr: 5000,
  vimeo: 5000,
  dailymotion: 5000,
  behance: 5000,
  dribbble: 5000,
  medium: 5000,
  imgur: 5000,
  "9gag": 5000,
  flickr: 5000,
  rumble: 5000,
};

export const POST_STATUS = {
  DRAFT: "draft",
  SCHEDULED: "scheduled",
  PUBLISHED: "published",
  FAILED: "failed",
  PENDING: "pending",
} as const;

export type PostStatus = (typeof POST_STATUS)[keyof typeof POST_STATUS];
