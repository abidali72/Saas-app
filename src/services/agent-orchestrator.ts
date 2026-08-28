import { prisma } from "@/lib/prisma";
import { BrowserAgent, BrowserSession, PublishAction, BrowserActionResult, BrowserActionLog } from "./browser-agent";
import { decryptPayload } from "./vault";

export interface AgentJob {
  id: string;
  userId: string;
  postId: string;
  platform: string;
  status: "queued" | "running" | "success" | "failed" | "retrying";
  action: PublishAction;
  authMethod: "oauth" | "credentials" | "cookies";
  retryCount: number;
  maxRetries: number;
  logs: BrowserActionLog[];
  result?: BrowserActionResult;
  createdAt: Date;
  updatedAt: Date;
  scheduledAt?: Date;
}

export interface AgentJobCreate {
  userId: string;
  postId: string;
  platform: string;
  action: PublishAction;
  scheduledAt?: Date;
}

interface RateLimitConfig {
  maxPerHour: number;
  cooldownSeconds: number;
}

const PLATFORM_RATE_LIMITS: Record<string, RateLimitConfig> = {
  facebook: { maxPerHour: 10, cooldownSeconds: 60 },
  instagram: { maxPerHour: 6, cooldownSeconds: 120 },
  twitter: { maxPerHour: 50, cooldownSeconds: 30 },
  linkedin: { maxPerHour: 20, cooldownSeconds: 45 },
  tiktok: { maxPerHour: 5, cooldownSeconds: 180 },
  youtube: { maxPerHour: 3, cooldownSeconds: 300 },
  pinterest: { maxPerHour: 30, cooldownSeconds: 30 },
  reddit: { maxPerHour: 10, cooldownSeconds: 60 },
  tumblr: { maxPerHour: 20, cooldownSeconds: 30 },
  medium: { maxPerHour: 5, cooldownSeconds: 120 },
  telegram: { maxPerHour: 60, cooldownSeconds: 10 },
  whatsapp: { maxPerHour: 30, cooldownSeconds: 20 },
  discord: { maxPerHour: 30, cooldownSeconds: 20 },
  blogger: { maxPerHour: 10, cooldownSeconds: 60 },
};

export class AgentOrchestrator {
  private activeJobs: Map<string, AgentJob> = new Map();
  private jobQueues: Map<string, AgentJob[]> = new Map();
  private rateLimitTracker: Map<string, { count: number; resetAt: Date }> = new Map();

  async createJob(input: AgentJobCreate): Promise<AgentJob> {
    const id = `job_${Date.now()}_${Math.random().toString(36).substring(2, 8)}`;
    const job: AgentJob = {
      id,
      userId: input.userId,
      postId: input.postId,
      platform: input.platform,
      status: "queued",
      action: input.action,
      authMethod: "oauth",
      retryCount: 0,
      maxRetries: 3,
      logs: [],
      createdAt: new Date(),
      updatedAt: new Date(),
      scheduledAt: input.scheduledAt,
    };

    if (input.scheduledAt && input.scheduledAt > new Date()) {
      job.status = "queued";
      await this.scheduleJob(job);
    } else {
      this.enqueueJob(job);
    }

    return job;
  }

  private async scheduleJob(job: AgentJob): Promise<void> {
    const delay = job.scheduledAt!.getTime() - Date.now();
    setTimeout(async () => {
      this.enqueueJob(job);
      await this.processNextJob(job.platform);
    }, delay);
  }

  private enqueueJob(job: AgentJob): void {
    const queue = this.jobQueues.get(job.platform) || [];
    queue.push(job);
    this.jobQueues.set(job.platform, queue);
  }

  private checkRateLimit(platform: string): boolean {
    const limits = PLATFORM_RATE_LIMITS[platform];
    if (!limits) return true;

    const tracker = this.rateLimitTracker.get(platform);
    const now = new Date();

    if (!tracker || now > tracker.resetAt) {
      this.rateLimitTracker.set(platform, { count: 1, resetAt: new Date(now.getTime() + 3600000) });
      return true;
    }

    if (tracker.count >= limits.maxPerHour) {
      return false;
    }

    tracker.count++;
    return true;
  }

  async processNextJob(platform: string): Promise<void> {
    const queue = this.jobQueues.get(platform) || [];
    if (queue.length === 0) return;

    if (!this.checkRateLimit(platform)) {
      setTimeout(() => this.processNextJob(platform), 60000);
      return;
    }

    const job = queue.shift()!;
    this.jobQueues.set(platform, queue);
    this.activeJobs.set(job.id, job);

    job.status = "running";
    job.updatedAt = new Date();
    await this.updateJobStatus(job);

    try {
      const agent = new BrowserAgent({ headless: true, retryCount: job.maxRetries });
      const session = await this.loadSession(job.userId, job.platform);
      if (!session) {
        job.status = "failed";
        job.logs.push({ timestamp: new Date(), action: "session", status: "error", message: "No valid session found" });
        await this.updateJobStatus(job);
        return;
      }

      job.authMethod = session.authMethod;
      const result = await agent.executePublish(job.platform, job.action, session);
      job.logs = agent.getLogs();

      if (result.success) {
        job.status = "success";
        job.result = result;
        await this.recordPublishSuccess(job, result);
      } else {
        job.status = "failed";
        job.result = result;
      }

      job.updatedAt = new Date();
      await this.updateJobStatus(job);

      if (job.status === "failed" && job.retryCount < job.maxRetries) {
        job.retryCount++;
        job.status = "retrying";
        this.enqueueJob(job);
      }
    } catch (err: any) {
      job.status = "failed";
      job.logs.push({ timestamp: new Date(), action: "error", status: "error", message: err.message });
      await this.updateJobStatus(job);
    } finally {
      this.activeJobs.delete(job.id);
    }
  }

  private async loadSession(userId: string, platform: string): Promise<BrowserSession | null> {
    const agent = new BrowserAgent();
    return agent.loadSession(userId, platform);
  }

  private async recordPublishSuccess(job: AgentJob, result: BrowserActionResult): Promise<void> {
    try {
      await prisma.postPlatform.updateMany({
        where: { postId: job.postId, platform: job.platform },
        data: {
          status: "published",
          platformPostId: result.postId ?? null,
          publishedAt: new Date(),
        },
      });
    } catch {
    }
  }

  private async updateJobStatus(job: AgentJob): Promise<void> {
    try {
      await prisma.post.update({
        where: { id: job.postId },
        data: {
          status: job.status === "success" ? "published" : job.status === "failed" ? "failed" : "scheduled",
        },
      });
    } catch {
    }
  }

  getActiveJobCount(): number {
    return this.activeJobs.size;
  }

  getQueuedJobCount(): number {
    let count = 0;
    for (const queue of this.jobQueues.values()) {
      count += queue.length;
    }
    return count;
  }

  getJobStatus(jobId: string): AgentJob | undefined {
    return this.activeJobs.get(jobId);
  }

  async getJobHistory(userId: string, limit = 50): Promise<AgentJob[]> {
    const posts = await prisma.post.findMany({
      where: { userId },
      orderBy: { updatedAt: "desc" },
      take: limit,
      include: { postPlatforms: true },
    });

    return posts.map((p) => ({
      id: p.id,
      userId: p.userId,
      postId: p.id,
      platform: p.postPlatforms[0]?.platform || "unknown",
      status: (p.status as AgentJob["status"]) || "queued",
      action: { type: "post" as const, content: p.content, mediaUrls: JSON.parse(p.mediaUrls || "[]") },
      authMethod: "oauth" as const,
      retryCount: 0,
      maxRetries: 3,
      logs: [],
      createdAt: p.createdAt,
      updatedAt: p.updatedAt,
      scheduledAt: p.scheduledAt ?? undefined,
    }));
  }
}

export const agentOrchestrator = new AgentOrchestrator();
