"use client";
import { useState, useEffect } from "react";
import { AggregatedAnalytics } from "@/types/analytics";
import { PlatformId } from "@/types/platforms";

export function useAnalytics(platform?: PlatformId | "all", dateRange?: { from: Date; to: Date }) {
  const [data, setData] = useState<AggregatedAnalytics | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    const fetchData = async () => {
      await new Promise((r) => setTimeout(r, 500));
      setData({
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
      });
      setLoading(false);
    };
    fetchData();
  }, [platform, dateRange]);

  return { data, loading };
}
