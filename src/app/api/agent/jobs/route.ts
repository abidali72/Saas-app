import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { agentOrchestrator, AgentJobCreate } from "@/services/agent-orchestrator";

export async function GET() {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const jobs = await agentOrchestrator.getJobHistory(session.user.id);
  return NextResponse.json({
    jobs,
    activeCount: agentOrchestrator.getActiveJobCount(),
    queuedCount: agentOrchestrator.getQueuedJobCount(),
  });
}

export async function POST(req: Request) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await req.json();
  const { postId, platform, content, mediaUrls, actionType, scheduledAt } = body as {
    postId?: string;
    platform?: string;
    content?: string;
    mediaUrls?: string[];
    actionType?: "post" | "reply" | "repost";
    scheduledAt?: string;
  };

  if (!postId || !platform || !content) {
    return NextResponse.json({ error: "Missing required fields: postId, platform, content" }, { status: 400 });
  }

  const jobInput: AgentJobCreate = {
    userId: session.user.id,
    postId,
    platform,
    action: {
      type: actionType || "post",
      content,
      mediaUrls: mediaUrls || [],
    },
    scheduledAt: scheduledAt ? new Date(scheduledAt) : undefined,
  };

  const job = await agentOrchestrator.createJob(jobInput);
  return NextResponse.json(job, { status: 201 });
}
