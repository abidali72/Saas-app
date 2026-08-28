import { dispatchPlatformAgent, getAgentAuthMode, AgentJobPayload, AgentJobResult } from "@/workers/agents/platform-agents";

export async function dispatchAgentJobs(
  userId: string,
  postId: string,
  platforms: string[],
  mediaUrls: string[],
  caption: string,
  scheduledAt: string | null
): Promise<AgentJobResult[]> {
  const jobs = platforms.map(async (platform) => {
    const authMode = await getAgentAuthMode(platform);
    const job: AgentJobPayload = {
      platform,
      userId,
      postId,
      mediaUrls,
      caption,
      scheduledAt,
      authMode,
    };
    return dispatchPlatformAgent(job);
  });

  return Promise.all(jobs);
}
