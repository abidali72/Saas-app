import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { growthEngine } from "@/services/growth-engine";

export async function POST(req: Request) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await req.json();
  const { topic, count } = body as { topic?: string; count?: number };

  if (!topic) {
    return NextResponse.json({ error: "Topic is required" }, { status: 400 });
  }

  const ideas = await growthEngine.generateContentIdeas(topic, count || 5);
  return NextResponse.json({ ideas });
}
