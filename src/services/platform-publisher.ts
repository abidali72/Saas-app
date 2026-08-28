import { prisma } from "@/lib/prisma";
import { FacebookService } from "@/services/social/facebook";
import { InstagramService } from "@/services/social/instagram";
import { TwitterService } from "@/services/social/twitter";
import { LinkedInService } from "@/services/social/linkedin";
import { TikTokService } from "@/services/social/tiktok";
import { YouTubeService } from "@/services/social/youtube";
import { SocialPlatformService } from "@/services/social/socialPlatform";
import { BrowserAgent } from "@/services/browser-agent";
import { agentOrchestrator, AgentJobCreate } from "@/services/agent-orchestrator";

const platformServices: Record<string, SocialPlatformService> = {
  facebook: new FacebookService(),
  instagram: new InstagramService(),
  twitter: new TwitterService(),
  linkedin: new LinkedInService(),
  tiktok: new TikTokService(),
  youtube: new YouTubeService(),
};

const browserAgentPlatforms = [
  "pinterest", "reddit", "tumblr", "medium", "telegram",
  "whatsapp", "discord", "blogger",
];

export interface PublishResult {
  platform: string;
  success: boolean;
  postId?: string;
  error?: string;
  agentLogs?: any[];
}

export async function publishToPlatform(
  userId: string,
  platform: string,
  content: string,
  mediaUrls: string[],
  postPlatformId: string
): Promise<PublishResult> {
  if (browserAgentPlatforms.includes(platform)) {
    return publishViaBrowserAgent(userId, platform, content, mediaUrls, postPlatformId);
  }

  const service = platformServices[platform];
  if (!service) {
    return { platform, success: false, error: `No service implemented for platform: ${platform}` };
  }

  const account = await prisma.socialAccount.findUnique({
    where: { platform_userId: { platform, userId } },
  });

  if (!account) {
    await prisma.postPlatform.update({
      where: { id: postPlatformId },
      data: { status: "failed" },
    });
    return { platform, success: false, error: `No connected account found for ${platform}. Please connect your account first.` };
  }

  if (account.status !== "connected") {
    await prisma.postPlatform.update({
      where: { id: postPlatformId },
      data: { status: "failed" },
    });
    return { platform, success: false, error: `Account for ${platform} is not connected.` };
  }

  try {
    const result = await service.publish(content, mediaUrls, account.accessToken);

    await prisma.postPlatform.update({
      where: { id: postPlatformId },
      data: {
        status: result.success ? "published" : "failed",
        platformPostId: result.postId ?? null,
        publishedAt: result.success ? new Date() : null,
      },
    });

    return {
      platform,
      success: result.success,
      postId: result.postId,
      error: result.error,
    };
  } catch (err) {
    await prisma.postPlatform.update({
      where: { id: postPlatformId },
      data: { status: "failed" },
    });

    return {
      platform,
      success: false,
      error: err instanceof Error ? err.message : "Unknown error during publishing",
    };
  }
}

async function publishViaBrowserAgent(
  userId: string,
  platform: string,
  content: string,
  mediaUrls: string[],
  postPlatformId: string
): Promise<PublishResult> {
  try {
    const agent = new BrowserAgent({ headless: true, retryCount: 3 });
    const session = await agent.loadSession(userId, platform);

    if (!session) {
      await prisma.postPlatform.update({
        where: { id: postPlatformId },
        data: { status: "failed" },
      });
      return { platform, success: false, error: `No browser session available for ${platform}. Store credentials via Settings > Add Custom Account.` };
    }

    const result = await agent.executePublish(platform, {
      type: "post", content, mediaUrls,
    }, session);

    await prisma.postPlatform.update({
      where: { id: postPlatformId },
      data: {
        status: result.success ? "published" : "failed",
        platformPostId: result.postId ?? null,
        publishedAt: result.success ? new Date() : null,
      },
    });

    return {
      platform,
      success: result.success,
      postId: result.postId,
      error: result.error,
      agentLogs: result.logs,
    };
  } catch (err) {
    await prisma.postPlatform.update({
      where: { id: postPlatformId },
      data: { status: "failed" },
    });
    return {
      platform,
      success: false,
      error: err instanceof Error ? err.message : "Browser agent error",
    };
  }
}

export async function publishToPlatforms(
  userId: string,
  platforms: string[],
  content: string,
  mediaUrls: string[],
  postPlatforms: { id: string; platform: string }[]
): Promise<PublishResult[]> {
  const jobInputs: AgentJobCreate[] = platforms.map((platform) => {
    const pp = postPlatforms.find((p) => p.platform === platform);
    return {
      userId,
      postId: pp?.id || "",
      platform,
      action: { type: "post", content, mediaUrls },
    };
  });

  const results: PublishResult[] = [];
  for (const input of jobInputs) {
    const job = await agentOrchestrator.createJob(input);
    results.push({
      platform: input.platform,
      success: true,
      postId: job.id,
    });
  }

  return results;
}
