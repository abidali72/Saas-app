import { SocialPlatformService } from "./socialPlatform";
import { PlatformId } from "@/types/platforms";

export class LinkedInService implements SocialPlatformService {
  platform: PlatformId = "linkedin";

  async publish(content: string, mediaUrls: string[], accessToken: string): Promise<{ success: boolean; postId?: string; error?: string }> {
    try {
      const userRes = await fetch("https://api.linkedin.com/v2/userinfo", {
        headers: { Authorization: `Bearer ${accessToken}` },
      });
      const userData = await userRes.json();
      const author = `urn:li:person:${userData.sub}`;

      const body: any = {
        author,
        lifecycleState: "PUBLISHED",
        specificContent: {
          "com.linkedin.ugc.ShareContent": {
            shareCommentary: { text: content.slice(0, 3000) },
            shareMediaCategory: mediaUrls.length > 0 ? "IMAGE" : "NONE",
          },
        },
        visibility: { "com.linkedin.ugc.MemberNetworkVisibility": "PUBLIC" },
      };

      if (mediaUrls.length > 0) {
        body.specificContent["com.linkedin.ugc.ShareContent"].media = mediaUrls.map((url) => ({
          status: "READY",
          description: { text: "" },
          media: url,
          title: { text: "" },
        }));
      }

      const res = await fetch("https://api.linkedin.com/v2/ugcPosts", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${accessToken}`,
          "Content-Type": "application/json",
          "X-Restli-Protocol-Version": "2.0.0",
        },
        body: JSON.stringify(body),
      });
      const data = await res.json();
      if (!res.ok) {
        return { success: false, error: `LinkedIn API error: ${data.message ?? JSON.stringify(data)}` };
      }
      const postId = data.id?.split(":")?.pop() ?? data.id;
      return { success: true, postId };
    } catch (err) {
      return { success: false, error: `LinkedIn API error: ${err instanceof Error ? err.message : "Unknown error"}` };
    }
  }

  async validateConnection(accessToken: string): Promise<boolean> {
    try {
      const res = await fetch("https://api.linkedin.com/v2/userinfo", {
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
