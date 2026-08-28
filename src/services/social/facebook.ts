import { SocialPlatformService } from "./socialPlatform";
import { PlatformId } from "@/types/platforms";

const FB_API_VERSION = "v22.0";
const FB_GRAPH_BASE = `https://graph.facebook.com/${FB_API_VERSION}`;

export class FacebookService implements SocialPlatformService {
  platform: PlatformId = "facebook";

  async publish(
    content: string,
    mediaUrls: string[],
    accessToken: string
  ): Promise<{ success: boolean; postId?: string; error?: string }> {
    try {
      const pagesRes = await fetch(
        `${FB_GRAPH_BASE}/me/accounts?fields=id,name,access_token&access_token=${accessToken}`
      );
      const pagesData = await pagesRes.json();
      const page = pagesData.data?.[0];

      if (!page) {
        return { success: false, error: "No Facebook Page found. You need a Facebook Page to publish." };
      }

      const pageAccessToken = page.access_token;
      const pageId = page.id;

      if (mediaUrls.length > 0) {
        const mediaIds: string[] = [];
        for (const url of mediaUrls) {
          const photoRes = await fetch(
            `${FB_GRAPH_BASE}/${pageId}/photos?url=${encodeURIComponent(url)}&published=false&access_token=${pageAccessToken}`,
            { method: "POST" }
          );
          const photoData = await photoRes.json();
          if (photoData.id) mediaIds.push(photoData.id);
        }

        if (mediaIds.length === 1) {
          const res = await fetch(
            `${FB_GRAPH_BASE}/${mediaIds[0]}?access_token=${pageAccessToken}`,
            {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ message: content }),
            }
          );
          const data = await res.json();
          if (!res.ok) {
            return { success: false, error: `Facebook API error: ${data.error?.message ?? "Unknown"}` };
          }
          return { success: true, postId: data.id };
        }

        const res = await fetch(
          `${FB_GRAPH_BASE}/${pageId}/feed?access_token=${pageAccessToken}`,
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              message: content,
              attached_media: mediaIds.map((id) => ({ media_fbid: id })),
            }),
          }
        );
        const data = await res.json();
        if (!res.ok) {
          return { success: false, error: `Facebook API error: ${data.error?.message ?? "Unknown"}` };
        }
        return { success: true, postId: data.id };
      }

      const res = await fetch(
        `${FB_GRAPH_BASE}/${pageId}/feed?access_token=${pageAccessToken}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ message: content }),
        }
      );
      const data = await res.json();
      if (!res.ok) {
        return { success: false, error: `Facebook API error: ${data.error?.message ?? "Unknown"}` };
      }
      return { success: true, postId: data.id };
    } catch (err) {
      return { success: false, error: `Facebook API error: ${err instanceof Error ? err.message : "Unknown error"}` };
    }
  }

  async validateConnection(accessToken: string): Promise<boolean> {
    try {
      const res = await fetch(`${FB_GRAPH_BASE}/me?access_token=${accessToken}`);
      return res.ok;
    } catch {
      return false;
    }
  }

  async getAnalytics(_postId: string, _accessToken: string): Promise<{ likes: number; views: number; comments: number; shares: number }> {
    return { likes: 0, views: 0, comments: 0, shares: 0 };
  }
}
