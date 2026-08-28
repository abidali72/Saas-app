import { PlatformId } from "@/types/platforms";

export interface SocialPlatformService {
  platform: PlatformId;
  publish(content: string, mediaUrls: string[], accessToken: string): Promise<{ success: boolean; postId?: string; error?: string }>;
  validateConnection(accessToken: string): Promise<boolean>;
  getAnalytics(postId: string, accessToken: string): Promise<{ likes: number; views: number; comments: number; shares: number }>;
}
