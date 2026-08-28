import { PlatformId } from "./platforms";

export interface AnalyticsData {
  id: string;
  postPlatformId: string;
  likes: number;
  views: number;
  comments: number;
  shares: number;
  date: string;
}

export interface AggregatedAnalytics {
  totalPosts: number;
  totalReach: number;
  totalEngagement: number;
  engagementRate: number;
  scheduledCount: number;
  platformBreakdown: PlatformAnalytics[];
}

export interface PlatformAnalytics {
  platform: PlatformId;
  posts: number;
  likes: number;
  views: number;
  comments: number;
  shares: number;
}
