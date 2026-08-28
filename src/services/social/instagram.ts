import { SocialPlatformService } from "./socialPlatform";
import { PlatformId } from "@/types/platforms";

const IG_API_VERSION = "v22.0";
const IG_GRAPH_BASE = `https://graph.facebook.com/${IG_API_VERSION}`;

export class InstagramService implements SocialPlatformService {
  platform: PlatformId = "instagram";

  private async getIgBusinessAccountId(accessToken: string): Promise<string | null> {
    try {
      const pagesRes = await fetch(
        `${IG_GRAPH_BASE}/me/accounts?fields=instagram_business_account&access_token=${accessToken}`
      );
      const pagesData = await pagesRes.json();
      const page = pagesData.data?.[0];
      return page?.instagram_business_account?.id ?? null;
    } catch {
      return null;
    }
  }

  async publish(
    content: string,
    mediaUrls: string[],
    accessToken: string
  ): Promise<{ success: boolean; postId?: string; error?: string }> {
    try {
      const igUserId = await this.getIgBusinessAccountId(accessToken);
      if (!igUserId) {
        return {
          success: false,
          error: "No Instagram Business account linked to your Facebook Page. Make sure your Instagram account is a Business/Creator account linked to a Facebook Page.",
        };
      }

      const caption = content.slice(0, 2200);

      if (mediaUrls.length === 0) {
        return { success: false, error: "Instagram requires at least one image or video." };
      }

      const mediaUrl = mediaUrls[0];
      const isVideo = mediaUrl.match(/\.(mp4|mov|avi|webm)$/i);

      let mediaEndpoint: string;
      if (mediaUrls.length > 1) {
        const childrenIds: string[] = [];
        for (const url of mediaUrls) {
          const childRes = await fetch(
                `${IG_GRAPH_BASE}/${igUserId}/media?access_token=${accessToken}`,
                {
                  method: "POST",
                  headers: { "Content-Type": "application/json" },
                  body: JSON.stringify({
                    image_url: url,
                    is_carousel_item: true,
                  }),
                }
              );
          const childData = await childRes.json();
          if (!childRes.ok) {
            return { success: false, error: `Failed to create carousel item: ${childData.error?.message ?? "Unknown error"}` };
          }
          childrenIds.push(childData.id);
        }

        mediaEndpoint = `${IG_GRAPH_BASE}/${igUserId}/media?access_token=${accessToken}`;
        const createRes = await fetch(mediaEndpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            media_type: "CAROUSEL",
            children: childrenIds,
            caption,
          }),
        });
        const createData = await createRes.json();
        if (!createRes.ok) {
          return { success: false, error: `Failed to create carousel: ${createData.error?.message ?? "Unknown error"}` };
        }

        const publishRes = await fetch(
          `${IG_GRAPH_BASE}/${igUserId}/media_publish?access_token=${accessToken}`,
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ creation_id: createData.id }),
          }
        );
        const publishData = await publishRes.json();
        if (!publishRes.ok) {
          return { success: false, error: `Failed to publish carousel: ${publishData.error?.message ?? "Unknown error"}` };
        }

        return { success: true, postId: publishData.id };
      }

      if (isVideo) {
        mediaEndpoint = `${IG_GRAPH_BASE}/${igUserId}/media?access_token=${accessToken}`;
        const createRes = await fetch(mediaEndpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            media_type: "VIDEO",
            video_url: mediaUrl,
            caption,
          }),
        });
        const createData = await createRes.json();
        if (!createRes.ok) {
          return { success: false, error: `Failed to create video container: ${createData.error?.message ?? "Unknown error"}` };
        }

        let status = "IN_PROGRESS";
        while (status === "IN_PROGRESS") {
          await new Promise((r) => setTimeout(r, 2000));
          const statusRes = await fetch(
            `${IG_GRAPH_BASE}/${createData.id}?fields=status_code&access_token=${accessToken}`
          );
          const statusData = await statusRes.json();
          status = statusData.status_code;
          if (status === "FINISHED") break;
          if (status === "ERROR" || status === "EXPIRED") {
            return { success: false, error: "Video processing failed on Instagram's side." };
          }
        }

        const publishRes = await fetch(
          `${IG_GRAPH_BASE}/${igUserId}/media_publish?access_token=${accessToken}`,
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ creation_id: createData.id }),
          }
        );
        const publishData = await publishRes.json();
        if (!publishRes.ok) {
          return { success: false, error: `Failed to publish video: ${publishData.error?.message ?? "Unknown error"}` };
        }

        return { success: true, postId: publishData.id };
      }

      const createRes = await fetch(
        `${IG_GRAPH_BASE}/${igUserId}/media?access_token=${accessToken}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ image_url: mediaUrl, caption }),
        }
      );
      const createData = await createRes.json();
      if (!createRes.ok) {
        return { success: false, error: `Failed to create media container: ${createData.error?.message ?? "Unknown error"}` };
      }

      const publishRes = await fetch(
        `${IG_GRAPH_BASE}/${igUserId}/media_publish?access_token=${accessToken}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ creation_id: createData.id }),
        }
      );
      const publishData = await publishRes.json();
      if (!publishRes.ok) {
        return { success: false, error: `Failed to publish media: ${publishData.error?.message ?? "Unknown error"}` };
      }

      return { success: true, postId: publishData.id };
    } catch (err) {
      return { success: false, error: `Instagram API error: ${err instanceof Error ? err.message : "Unknown error"}` };
    }
  }

  async validateConnection(accessToken: string): Promise<boolean> {
    try {
      const res = await fetch(`${IG_GRAPH_BASE}/me?access_token=${accessToken}`);
      return res.ok;
    } catch {
      return false;
    }
  }

  async getAnalytics(_postId: string, _accessToken: string): Promise<{ likes: number; views: number; comments: number; shares: number }> {
    return { likes: 0, views: 0, comments: 0, shares: 0 };
  }
}
