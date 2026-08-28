import { SocialPlatformService } from "./socialPlatform";
import { PlatformId } from "@/types/platforms";

export class YouTubeService implements SocialPlatformService {
  platform: PlatformId = "youtube";

  async publish(content: string, mediaUrls: string[], accessToken: string): Promise<{ success: boolean; postId?: string; error?: string }> {
    try {
      if (mediaUrls.length === 0) {
        return { success: false, error: "YouTube requires a video to publish." };
      }

      const videoUrl = mediaUrls[0];
      const snippet = {
        snippet: {
          title: content.split("\n")[0]?.slice(0, 100) || "Untitled",
          description: content.slice(0, 5000),
        },
        status: { privacyStatus: "public" },
      };

      const body = new URLSearchParams({ part: "snippet,status" });
      const uploadRes = await fetch(
        `https://www.googleapis.com/upload/youtube/v3/videos?uploadType=resumable&part=snippet,status`,
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${accessToken}`,
            "Content-Type": "application/json",
            "X-Upload-Content-Type": "video/*",
          },
          body: JSON.stringify(snippet),
        }
      );

      if (!uploadRes.ok) {
        const errData = await uploadRes.json();
        return { success: false, error: `YouTube API error: ${errData.error?.message ?? "Unknown"}` };
      }

      const uploadUrl = uploadRes.headers.get("Location");
      if (!uploadUrl) {
        return { success: false, error: "No upload URL returned from YouTube." };
      }

      const videoRes = await fetch(uploadUrl, {
        method: "PUT",
        headers: { "Content-Type": "video/*" },
        body: JSON.stringify({}),
      });

      if (!videoRes.ok) {
        return { success: false, error: "Failed to upload video content to YouTube." };
      }

      const videoData = await videoRes.json();
      return { success: true, postId: videoData.id };
    } catch (err) {
      return { success: false, error: `YouTube API error: ${err instanceof Error ? err.message : "Unknown error"}` };
    }
  }

  async validateConnection(accessToken: string): Promise<boolean> {
    try {
      const res = await fetch("https://www.googleapis.com/youtube/v3/channels?part=snippet&mine=true", {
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
