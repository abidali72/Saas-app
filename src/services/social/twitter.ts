import { SocialPlatformService } from "./socialPlatform";
import { PlatformId } from "@/types/platforms";

export class TwitterService implements SocialPlatformService {
  platform: PlatformId = "twitter";
  
  async publish(content: string, mediaUrls: string[], accessToken: string): Promise<{ success: boolean; postId?: string; error?: string }> {
    try {
      const tweetBody: any = { text: content.slice(0, 280) };
      if (mediaUrls.length > 0) {
        const mediaIds: string[] = [];
        for (const url of mediaUrls) {
          const mediaRes = await fetch("https://upload.twitter.com/1.1/media/upload.json", {
            method: "POST",
            headers: {
              Authorization: `Bearer ${accessToken}`,
              "Content-Type": "application/x-www-form-urlencoded",
            },
            body: new URLSearchParams({ media_url: url }).toString(),
          });
          if (mediaRes.ok) {
            const mediaData = await mediaRes.json();
            if (mediaData.media_id_string) mediaIds.push(mediaData.media_id_string);
          }
        }
        if (mediaIds.length > 0) {
          tweetBody.media = { media_ids: mediaIds };
        }
      }

      const res = await fetch("https://api.twitter.com/2/tweets", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${accessToken}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(tweetBody),
      });
      const data = await res.json();
      if (!res.ok) {
        return { success: false, error: `Twitter API error: ${data.detail ?? data.title ?? "Unknown"}` };
      }
      return { success: true, postId: data.data?.id };
    } catch (err) {
      return { success: false, error: `Twitter API error: ${err instanceof Error ? err.message : "Unknown error"}` };
    }
  }

  async validateConnection(accessToken: string): Promise<boolean> {
    try {
      const res = await fetch("https://api.twitter.com/2/users/me", {
        headers: { Authorization: `Bearer ${accessToken}` },
      });
      return res.ok;
    } catch {
      return false;
    }
  }

  async getAnalytics(_postId: string, _accessToken: string): Promise<{ likes: number; views: number; comments: number; shares: number }> {
    return { likes: 0, views: 0, comments: 0, shares: 0 };
  }
}
