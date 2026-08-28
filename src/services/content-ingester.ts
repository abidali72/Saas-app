export interface FeedEntry {
  id: string;
  title: string;
  content: string;
  summary: string;
  url: string;
  imageUrl?: string;
  author?: string;
  categories: string[];
  publishedAt: Date;
  source: string;
}

export interface IngestedContent {
  id: string;
  originalTitle: string;
  originalContent: string;
  platformContent: Record<string, string>;
  suggestedHashtags: string[];
  suggestedCaption: string;
  mediaUrls: string[];
  categories: string[];
  source: string;
  sourceUrl: string;
}

export interface RSSFeedConfig {
  id: string;
  name: string;
  url: string;
  category: string;
  autoPost: boolean;
  platforms: string[];
  interval: number;
}

export class ContentIngester {
  private feeds: RSSFeedConfig[] = [];

  async addFeed(config: RSSFeedConfig): Promise<void> {
    this.feeds.push(config);
  }

  async removeFeed(id: string): Promise<void> {
    this.feeds = this.feeds.filter((f) => f.id !== id);
  }

  getFeeds(): RSSFeedConfig[] {
    return [...this.feeds];
  }

  async fetchFeed(url: string): Promise<FeedEntry[]> {
    try {
      const res = await fetch(url);
      const text = await res.text();

      const entries: FeedEntry[] = [];
      const itemRegex = /<(?:entry|item)>([\s\S]*?)<\/(?:entry|item)>/gi;
      const titleRegex = /<title[^>]*>(?:<!\[CDATA\[([^\]]*)\]\]>|([^<]*))<\/title>/i;
      const linkRegex = /<(?:link[^>]*href|link[^>]*>)\s*"?([^"\s>]+)"?\s*\/?>/i;
      const descRegex = /<(?:description|summary|content)[^>]*>(?:<!\[CDATA\[([^\]]*)\]\]>|([^<]*))<\/(?:description|summary|content)>/i;
      const pubDateRegex = /<(?:published|pubDate|updated)[^>]*>([^<]*)<\/(?:published|pubDate|updated)>/i;
      const catRegex = /<category[^>]*>([^<]*)<\/category>/gi;
      const mediaRegex = /<media:content[^>]*url="([^"]*)"/i;

      let match;
      while ((match = itemRegex.exec(text)) !== null) {
        const item = match[1];
        const titleMatch = titleRegex.exec(item);
        const linkMatch = linkRegex.exec(item);
        const descMatch = descRegex.exec(item);
        const dateMatch = pubDateRegex.exec(item);
        const mediaMatch = mediaRegex.exec(item);

        const categories: string[] = [];
        let catMatch;
        while ((catMatch = catRegex.exec(item)) !== null) {
          categories.push(catMatch[1]);
        }

        const title = titleMatch?.[1] || titleMatch?.[2] || "Untitled";
        const content = descMatch?.[1] || descMatch?.[2] || "";
        const summary = content.replace(/<[^>]+>/g, "").slice(0, 300);

        entries.push({
          id: `entry_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`,
          title: title.trim(),
          content,
          summary: summary.trim(),
          url: linkMatch?.[1] || "",
          imageUrl: mediaMatch?.[1] || undefined,
          categories,
          publishedAt: dateMatch?.[1] ? new Date(dateMatch[1]) : new Date(),
          source: url,
        });
      }

      return entries;
    } catch {
      return [];
    }
  }

  async processEntry(entry: FeedEntry, platforms: string[]): Promise<IngestedContent> {
    const platformContent: Record<string, string> = {};
    for (const platform of platforms) {
      platformContent[platform] = this.optimizeForPlatform(entry.title + "\n\n" + entry.summary, platform);
    }

    const hashtags = this.extractHashtags(entry);
    const caption = this.generateCaption(entry);

    return {
      id: entry.id,
      originalTitle: entry.title,
      originalContent: entry.content,
      platformContent,
      suggestedHashtags: hashtags,
      suggestedCaption: caption,
      mediaUrls: entry.imageUrl ? [entry.imageUrl] : [],
      categories: entry.categories,
      source: entry.source,
      sourceUrl: entry.url,
    };
  }

  private optimizeForPlatform(content: string, platform: string): string {
    const limits: Record<string, number> = {
      twitter: 280, instagram: 2200, facebook: 63206, linkedin: 3000,
      tiktok: 150, youtube: 5000, pinterest: 500, threads: 500,
    };
    const limit = limits[platform] || 5000;
    if (content.length > limit) {
      return content.slice(0, limit - 3) + "...";
    }
    return content;
  }

  private extractHashtags(entry: FeedEntry): string[] {
    const words = (entry.title + " " + entry.summary + " " + entry.categories.join(" "))
      .toLowerCase()
      .replace(/[^\w\s#]/g, "")
      .split(/\s+/)
      .filter((w) => w.length > 3 && w.length < 20);

    const unique = [...new Set(words)];
    return unique.slice(0, 5).map((w) => `#${w}`);
  }

  private generateCaption(entry: FeedEntry): string {
    return `${entry.title}\n\n${entry.summary}\n\n📌 Read more: ${entry.url}`;
  }

  async autoPostFromFeeds(platforms: string[]): Promise<IngestedContent[]> {
    const results: IngestedContent[] = [];
    for (const feed of this.feeds) {
      try {
        const entries = await this.fetchFeed(feed.url);
        const recentEntries = entries.slice(0, 3);
        for (const entry of recentEntries) {
          const processed = await this.processEntry(entry, platforms);
          results.push(processed);
        }
      } catch {
        continue;
      }
    }
    return results;
  }
}

export const contentIngester = new ContentIngester();
