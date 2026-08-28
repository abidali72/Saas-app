import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { agentOrchestrator } from "@/services/agent-orchestrator";
import { BrowserAgent } from "@/services/browser-agent";

export async function POST(req: Request) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await req.json();
  const { platform, content, mediaUrls, authMethod } = body as {
    platform?: string;
    content?: string;
    mediaUrls?: string[];
    authMethod?: "oauth" | "credentials" | "cookies";
  };

  if (!platform || !content) {
    return NextResponse.json({ error: "Missing required fields: platform, content" }, { status: 400 });
  }

  const agent = new BrowserAgent({ headless: false, retryCount: 1 });
  const session_data = await agent.loadSession(session.user.id, platform);
  if (!session_data) {
    return NextResponse.json({ error: `No session available for ${platform}. Connect your account first.` }, { status: 400 });
  }

  const result = await agent.executePublish(platform, {
    type: "post",
    content,
    mediaUrls: mediaUrls || [],
  }, session_data);

  return NextResponse.json(result);
}
