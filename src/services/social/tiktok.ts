import { SocialPlatformService } from "./socialPlatform";
import { PlatformId } from "@/types/platforms";

export class TikTokService implements SocialPlatformService {
  platform: PlatformId = "tiktok";

  async publish(content: string, mediaUrls: string[], accessToken: string): Promise<{ success: boolean; postId?: string; error?: string }> {
    try {
      if (mediaUrls.length === 0) {
        return { success: false, error: "TikTok requires a video to publish." };
      }

      const videoUrl = mediaUrls[0];

      const videoRes = await fetch("https://open.tiktokapis.com/v2/video/upload/", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${accessToken}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          source: "PULL_FROM_URL",
          video_url: videoUrl,
        }),
      });

      if (!videoRes.ok) {
        const errData = await videoRes.json();
        return { success: false, error: `TikTok upload error: ${errData.error?.message ?? JSON.stringify(errData)}` };
      }

      const uploadData = await videoRes.json();
      const publishRes = await fetch("https://open.tiktokapis.com/v2/video/publish/", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${accessToken}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          post_info: { title: content.slice(0, 2200) },
          source: "PULL_FROM_URL",
          video_id: uploadData.data?.video_id,
        }),
      });
      const publishData = await publishRes.json();
      if (!publishRes.ok) {
        return { success: false, error: `TikTok publish error: ${publishData.error?.message ?? JSON.stringify(publishData)}` };
      }
      return { success: true, postId: publishData.data?.publish_id };
    } catch (err) {
      return { success: false, error: `TikTok API error: ${err instanceof Error ? err.message : "Unknown error"}` };
    }
  }

  async validateConnection(accessToken: string): Promise<boolean> {
    try {
      const res = await fetch("https://open.tiktokapis.com/v2/user/info/?fields=display_name", {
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
