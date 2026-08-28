import { AggregatedAnalytics, AnalyticsData } from "@/types/analytics";
import { PlatformId } from "@/types/platforms";

class AnalyticsService {
  async getAggregated(platform?: PlatformId | "all", startDate?: Date, endDate?: Date): Promise<AggregatedAnalytics> {
    await new Promise((r) => setTimeout(r, 500));
    return {
      totalPosts: 128,
      totalReach: 45230,
      totalEngagement: 8921,
      engagementRate: 19.7,
      scheduledCount: 15,
      platformBreakdown: [
        { platform: "facebook", posts: 45, likes: 3200, views: 15200, comments: 450, shares: 890 },
        { platform: "instagram", posts: 38, likes: 5600, views: 18900, comments: 780, shares: 340 },
        { platform: "twitter", posts: 52, likes: 1800, views: 8900, comments: 320, shares: 1200 },
        { platform: "linkedin", posts: 22, likes: 1200, views: 6500, comments: 210, shares: 450 },
        { platform: "tiktok", posts: 18, likes: 8900, views: 34500, comments: 430, shares: 2100 },
        { platform: "youtube", posts: 12, likes: 2400, views: 8900, comments: 180, shares: 340 },
      ],
    };
  }

  async getPostAnalytics(postId: string): Promise<AnalyticsData[]> {
    await new Promise((r) => setTimeout(r, 300));
    return Array.from({ length: 30 }, (_, i) => ({
      id: `a_${i}`,
      postPlatformId: postId,
      likes: Math.floor(Math.random() * 100),
      views: Math.floor(Math.random() * 1000),
      comments: Math.floor(Math.random() * 30),
      shares: Math.floor(Math.random() * 20),
      date: new Date(Date.now() - i * 86400000).toISOString(),
    }));
  }
}

export const analyticsService = new AnalyticsService();
