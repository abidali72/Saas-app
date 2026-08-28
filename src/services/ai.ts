export interface AIService {
  generateCaption(prompt: string, platform?: string): Promise<string>;
  generateHashtags(content: string, count?: number): Promise<string[]>;
  optimizeContent(content: string, platform: string): Promise<string>;
}

class StubAIService implements AIService {
  async generateCaption(prompt: string, _platform?: string): Promise<string> {
    await new Promise((r) => setTimeout(r, 800));
    const captions = [
      `✨ ${prompt}\n\nReady to take your content to the next level? We're excited to share this with you today! 🚀\n\n#ContentCreation #SocialMedia`,
      `🔥 Check this out! ${prompt}\n\nWe've been working hard on this and can't wait to hear your thoughts. Drop a comment below! 💬\n\n#Trending #NewContent`,
      `💡 ${prompt}\n\nHere's something we think you'll love. Save this for later and share with a friend! 📌\n\n#MustSee #Viral`,
    ];
    return captions[Math.floor(Math.random() * captions.length)];
  }

  async generateHashtags(_content: string, count: number = 5): Promise<string[]> {
    await new Promise((r) => setTimeout(r, 600));
    const allTags = [
      "socialmedia", "contentcreator", "marketing", "digitalmarketing", "growth",
      "branding", "entrepreneur", "business", "startup", "innovation",
      "trending", "viral", "explore", "discover", "featured",
      "photography", "design", "creative", "inspiration", "motivation",
    ];
    const shuffled = [...allTags].sort(() => Math.random() - 0.5);
    return shuffled.slice(0, count);
  }

  async optimizeContent(content: string, platform: string): Promise<string> {
    await new Promise((r) => setTimeout(r, 700));
    const limit = platform === "twitter" ? 280 : platform === "tiktok" ? 150 : 5000;
    if (content.length > limit) {
      return content.slice(0, limit - 3) + "...";
    }
    return content + `\n\n// Optimized for ${platform}`;
  }
}

export const aiService: AIService = new StubAIService();
