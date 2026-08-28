export interface PostingTimeRecommendation {
  platform: string;
  dayOfWeek: string;
  bestTimes: string[];
  score: number;
  confidence: "high" | "medium" | "low";
}

export interface TrendingTopic {
  id: string;
  keyword: string;
  platform: string;
  volume: number;
  trend: "rising" | "stable" | "falling";
  category: string;
  relatedHashtags: string[];
  source: string;
}

export interface CompetitorInsight {
  platform: string;
  competitorName: string;
  postFrequency: number;
  avgEngagement: number;
  topContentTypes: string[];
  commonHashtags: string[];
  postingTimes: string[];
  strengths: string[];
  gaps: string[];
}

export interface GrowthRecommendation {
  id: string;
  type: "timing" | "content" | "hashtag" | "platform" | "engagement";
  priority: "critical" | "high" | "medium" | "low";
  title: string;
  description: string;
  impact: string;
  actionItems: string[];
  platform?: string;
}

export interface GrowthReport {
  recommendations: GrowthRecommendation[];
  bestPostingTimes: PostingTimeRecommendation[];
  trendingTopics: TrendingTopic[];
  competitorInsights: CompetitorInsight[];
  platformScores: Record<string, number>;
  summary: {
    overallScore: number;
    topStrengths: string[];
    topWeaknesses: string[];
    projectedGrowth: number;
  };
}

export class GrowthEngine {
  async analyzeContentPerformance(userId: string): Promise<GrowthReport> {
    const postingTimes = await this.analyzeBestPostingTimes(userId);
    const trending = await this.fetchTrendingTopics();
    const competitors = await this.analyzeCompetitors(userId);
    const recommendations = this.generateRecommendations(postingTimes, trending, competitors);
    const scores = await this.calculatePlatformScores(userId);

    return {
      recommendations,
      bestPostingTimes: postingTimes,
      trendingTopics: trending,
      competitorInsights: competitors,
      platformScores: scores,
      summary: this.generateSummary(recommendations, scores),
    };
  }

  private async analyzeBestPostingTimes(_userId: string): Promise<PostingTimeRecommendation[]> {
    await new Promise((r) => setTimeout(r, 800));
    return [
      { platform: "instagram", dayOfWeek: "Monday", bestTimes: ["06:00", "09:00", "18:00"], score: 8.5, confidence: "high" },
      { platform: "instagram", dayOfWeek: "Wednesday", bestTimes: ["07:00", "10:00", "19:00"], score: 8.2, confidence: "high" },
      { platform: "instagram", dayOfWeek: "Friday", bestTimes: ["05:00", "08:00", "17:00"], score: 7.8, confidence: "medium" },
      { platform: "facebook", dayOfWeek: "Tuesday", bestTimes: ["08:00", "12:00", "15:00"], score: 7.5, confidence: "high" },
      { platform: "facebook", dayOfWeek: "Thursday", bestTimes: ["09:00", "13:00", "16:00"], score: 7.2, confidence: "medium" },
      { platform: "twitter", dayOfWeek: "Wednesday", bestTimes: ["07:00", "11:00", "17:00"], score: 8.8, confidence: "high" },
      { platform: "twitter", dayOfWeek: "Monday", bestTimes: ["06:00", "10:00", "16:00"], score: 8.1, confidence: "high" },
      { platform: "linkedin", dayOfWeek: "Tuesday", bestTimes: ["08:00", "10:00", "12:00"], score: 7.9, confidence: "high" },
      { platform: "linkedin", dayOfWeek: "Thursday", bestTimes: ["09:00", "11:00", "14:00"], score: 7.6, confidence: "medium" },
      { platform: "tiktok", dayOfWeek: "Thursday", bestTimes: ["07:00", "14:00", "21:00"], score: 9.2, confidence: "high" },
      { platform: "tiktok", dayOfWeek: "Saturday", bestTimes: ["09:00", "16:00", "22:00"], score: 8.7, confidence: "high" },
      { platform: "youtube", dayOfWeek: "Saturday", bestTimes: ["09:00", "14:00", "19:00"], score: 8.0, confidence: "medium" },
      { platform: "pinterest", dayOfWeek: "Saturday", bestTimes: ["08:00", "20:00", "23:00"], score: 7.5, confidence: "medium" },
      { platform: "reddit", dayOfWeek: "Monday", bestTimes: ["06:00", "10:00", "14:00"], score: 7.0, confidence: "low" },
    ];
  }

  private async fetchTrendingTopics(): Promise<TrendingTopic[]> {
    await new Promise((r) => setTimeout(r, 600));
    return [
      { id: "t1", keyword: "AI in Marketing", platform: "twitter", volume: 45200, trend: "rising", category: "Technology", relatedHashtags: ["#AIMarketing", "#ArtificialIntelligence", "#FutureOfMarketing"], source: "Twitter Trends" },
      { id: "t2", keyword: "Sustainable Branding", platform: "instagram", volume: 32100, trend: "rising", category: "Business", relatedHashtags: ["#SustainableBrand", "#EcoFriendly", "#GreenBusiness"], source: "Instagram Explore" },
      { id: "t3", keyword: "Video Content Strategy", platform: "linkedin", volume: 28400, trend: "rising", category: "Marketing", relatedHashtags: ["#VideoMarketing", "#ContentStrategy", "#VideoContent"], source: "LinkedIn Pulse" },
      { id: "t4", keyword: "Short Form Content", platform: "tiktok", volume: 56800, trend: "rising", category: "Content", relatedHashtags: ["#ShortFormContent", "#TrendingNow", "#ViralVideo"], source: "TikTok Trends" },
      { id: "t5", keyword: "Social Commerce", platform: "facebook", volume: 19800, trend: "stable", category: "E-commerce", relatedHashtags: ["#SocialCommerce", "#ShopNow", "#FacebookShop"], source: "Facebook Insights" },
      { id: "t6", keyword: "Creator Economy", platform: "twitter", volume: 24500, trend: "rising", category: "Business", relatedHashtags: ["#CreatorEconomy", "#ContentCreator", "#Monetization"], source: "Twitter Trends" },
      { id: "t7", keyword: "Mental Health at Work", platform: "linkedin", volume: 31200, trend: "rising", category: "Wellness", relatedHashtags: ["#MentalHealth", "#WorkplaceWellness", "#SelfCare"], source: "LinkedIn Pulse" },
      { id: "t8", keyword: "AI Generated Art", platform: "reddit", volume: 41500, trend: "rising", category: "Technology", relatedHashtags: ["#AIGenerated", "#DigitalArt", "#AIArt"], source: "Reddit Trending" },
    ];
  }

  private async analyzeCompetitors(_userId: string): Promise<CompetitorInsight[]> {
    await new Promise((r) => setTimeout(r, 700));
    return [
      {
        platform: "instagram", competitorName: "Brand A", postFrequency: 5, avgEngagement: 4.2,
        topContentTypes: ["Reels", "Carousels", "Stories"], commonHashtags: ["#Marketing", "#Growth", "#Tips"],
        postingTimes: ["09:00", "12:00", "18:00"], strengths: ["High engagement on Reels", "Consistent posting schedule"],
        gaps: ["Low weekend activity", "No user-generated content"],
      },
      {
        platform: "twitter", competitorName: "Brand B", postFrequency: 8, avgEngagement: 2.8,
        topContentTypes: ["Threads", "Polls", "Visual tweets"], commonHashtags: ["#Tech", "#Innovation", "#News"],
        postingTimes: ["07:00", "11:00", "15:00"], strengths: ["Strong thread engagement", "Timely news commentary"],
        gaps: ["No video content", "Low retweet rate"],
      },
      {
        platform: "linkedin", competitorName: "Brand C", postFrequency: 3, avgEngagement: 5.1,
        topContentTypes: ["Articles", "Infographics", "Video posts"], commonHashtags: ["#Leadership", "#Business", "#Growth"],
        postingTimes: ["08:00", "10:00", "12:00"], strengths: ["High-quality long-form content", "Strong professional network"],
        gaps: ["Infrequent posting", "No carousel posts"],
      },
    ];
  }

  private generateRecommendations(
    postingTimes: PostingTimeRecommendation[],
    topics: TrendingTopic[],
    competitors: CompetitorInsight[]
  ): GrowthRecommendation[] {
    const recommendations: GrowthRecommendation[] = [];

    for (const pt of postingTimes) {
      if (pt.confidence === "high") {
        recommendations.push({
          id: `time_${pt.platform}_${pt.dayOfWeek}`,
          type: "timing",
          priority: "high",
          title: `Optimal posting time on ${pt.platform}`,
          description: `Post on ${pt.dayOfWeek}s at ${pt.bestTimes[0]} for maximum engagement (score: ${pt.score}/10)`,
          impact: "Expected 25-40% increase in engagement",
          actionItems: [`Schedule posts for ${pt.dayOfWeek} at ${pt.bestTimes.join(", ")}`],
          platform: pt.platform,
        });
      }
    }

    for (const topic of topics) {
      if (topic.trend === "rising" && topic.volume > 25000) {
        recommendations.push({
          id: `topic_${topic.id}`,
          type: "content",
          priority: "high",
          title: `Capitalize on trending topic: ${topic.keyword}`,
          description: `${topic.keyword} is trending on ${topic.platform} with ${topic.volume.toLocaleString()} mentions`,
          impact: "Potential 50-100% increase in reach",
          actionItems: [`Create content around "${topic.keyword}"`, `Use hashtags: ${topic.relatedHashtags.slice(0, 3).join(", ")}`, `Post within the next 24 hours`],
          platform: topic.platform,
        });
      }
    }

    for (const comp of competitors) {
      if (comp.gaps.length > 0) {
        recommendations.push({
          id: `comp_${comp.platform}_${comp.competitorName}`,
          type: "content",
          priority: "medium",
          title: `Exploit competitor gap on ${comp.platform}`,
          description: `${comp.competitorName} is weak in: ${comp.gaps.join(", ")}`,
          impact: "Opportunity to capture underserved audience",
          actionItems: comp.gaps.map((g) => `Create more ${g.toLowerCase()} content`),
          platform: comp.platform,
        });
      }
    }

    recommendations.push({
      id: "hashtag_optimization",
      type: "hashtag",
      priority: "medium",
      title: "Optimize hashtag strategy",
      description: "Use a mix of broad and niche hashtags. Track which hashtags drive the most engagement.",
      impact: "15-30% increase in discoverability",
      actionItems: [
        "Use 3-5 high-volume hashtags per post",
        "Include 2-3 niche hashtags for targeted reach",
        "Rotate hashtags to avoid shadowbanning",
        "Create branded hashtag for campaigns",
      ],
    });

    recommendations.push({
      id: "cross_platform",
      type: "platform",
      priority: "medium",
      title: "Cross-platform repurposing",
      description: "Repurpose high-performing content across platforms with platform-specific optimization",
      impact: "40% more content with 20% less effort",
      actionItems: [
        "Turn Twitter threads into LinkedIn articles",
        "Repurpose Instagram Reels as TikTok videos",
        "Convert blog posts into Twitter threads",
        "Create YouTube Shorts from long-form videos",
      ],
    });

    recommendations.push({
      id: "engagement_boost",
      type: "engagement",
      priority: "high",
      title: "Boost engagement with interactive content",
      description: "Polls, quizzes, and Q&A sessions generate 2x more engagement than standard posts",
      impact: "50-80% increase in comments and shares",
      actionItems: [
        "Add a poll to 1 post per week per platform",
        "Host a weekly Q&A session on Instagram Stories",
        "Create interactive quizzes related to your niche",
        "Encourage user-generated content with challenges",
      ],
    });

    return recommendations;
  }

  private async calculatePlatformScores(_userId: string): Promise<Record<string, number>> {
    return {
      instagram: 78,
      facebook: 65,
      twitter: 82,
      linkedin: 71,
      tiktok: 88,
      youtube: 59,
      pinterest: 45,
      reddit: 52,
    };
  }

  private generateSummary(
    recommendations: GrowthRecommendation[],
    scores: Record<string, number>
  ): GrowthReport["summary"] {
    const critical = recommendations.filter((r) => r.priority === "critical");
    const high = recommendations.filter((r) => r.priority === "high");
    const avgScore = Object.values(scores).reduce((a, b) => a + b, 0) / Object.values(scores).length;

    return {
      overallScore: Math.round(avgScore),
      topStrengths: ["Strong TikTok engagement", "Consistent Twitter presence", "High-quality visual content"],
      topWeaknesses: critical.map((r) => r.title).concat(high.slice(0, 2).map((r) => r.title)),
      projectedGrowth: 23,
    };
  }

  async generateContentIdeas(topic: string, count = 5): Promise<string[]> {
    await new Promise((r) => setTimeout(r, 500));
    const templates = [
      `The Ultimate Guide to ${topic} in 2026`,
      `10 ${topic} Tips That Will Transform Your Strategy`,
      `Why ${topic} Matters More Than Ever`,
      `How We Used ${topic} to [Achieve Result]`,
      `The Future of ${topic}: What to Expect`,
      `${topic} vs Traditional Approaches: A Comparison`,
      `5 ${topic} Mistakes to Avoid`,
      `How to Get Started with ${topic} Today`,
      `Case Study: How [Brand] Nailed ${topic}`,
      `${topic} Trends to Watch This Year`,
    ];
    return templates.sort(() => Math.random() - 0.5).slice(0, count);
  }

  async analyzePostPerformance(content: string, platform: string): Promise<{
    readabilityScore: number;
    engagementPotential: number;
    suggestedLength: string;
    toneAnalysis: string;
    improvementTips: string[];
  }> {
    await new Promise((r) => setTimeout(r, 400));
    const length = content.length;
    const hasEmoji = /[\p{Emoji}]/u.test(content);
    const hasCTA = /(like|share|comment|follow|subscribe|click|visit|check|learn|try|get|start|sign|download)/i.test(content);
    const hasQuestion = content.includes("?");
    const hasHashtag = content.includes("#");
    const hasUrl = /https?:\/\/[^\s]+/.test(content);

    const tips: string[] = [];
    if (!hasEmoji) tips.push("Add emojis to increase engagement by up to 25%");
    if (!hasCTA) tips.push("Include a clear call-to-action to drive conversions");
    if (!hasQuestion) tips.push("Ask a question to encourage comments and discussion");
    if (!hasHashtag) tips.push("Add 3-5 relevant hashtags to improve discoverability");
    if (!hasUrl) tips.push("Include a link to drive traffic to your website");
    if (length > 500 && platform === "twitter") tips.push("Shorten your content for Twitter's 280 character limit");
    if (length < 50 && platform === "linkedin") tips.push("LinkedIn performs better with longer, value-driven content");

    return {
      readabilityScore: Math.min(100, 60 + (hasEmoji ? 10 : 0) + (hasHashtag ? 5 : 0) + (hasUrl ? 5 : 0)),
      engagementPotential: Math.min(100, 50 + (hasCTA ? 15 : 0) + (hasQuestion ? 10 : 0) + (hasEmoji ? 10 : 0)),
      suggestedLength: platform === "twitter" ? "71-100 chars" : platform === "tiktok" ? "50-100 chars" : "150-300 chars",
      toneAnalysis: length < 100 ? "Concise" : length > 500 ? "Detailed" : "Balanced",
      improvementTips: tips,
    };
  }
}

export const growthEngine = new GrowthEngine();
