export interface AgentJobPayload {
  platform: string;
  userId: string;
  postId: string;
  mediaUrls: string[];
  caption: string;
  scheduledAt: string | null;
  authMode: "oauth" | "credentials" | "cookies";
}

export interface AgentJobResult {
  platform: string;
  status: "queued" | "running" | "success" | "failed";
  message: string;
}

export async function dispatchPlatformAgent(job: AgentJobPayload): Promise<AgentJobResult> {
  // Placeholder worker logic for platform posting.
  // In a production system this would launch a headless browser or use the platform API.
  // Example: inject cookies into a Playwright browser context, navigate to the publish flow,
  // upload media, type captions, click publish, and verify success.
  return {
    platform: job.platform,
    status: "queued",
    message: `Job queued for ${job.platform} with ${job.authMode} mode.`,
  };
}

export async function getAgentAuthMode(platform: string): Promise<"oauth" | "credentials" | "cookies"> {
  const manualPlatforms = ["tumblr", "flickr", "9gag", "rumble"];
  if (manualPlatforms.includes(platform)) {
    return "cookies";
  }
  return "oauth";
}
