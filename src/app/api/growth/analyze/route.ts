import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { growthEngine } from "@/services/growth-engine";

export async function POST(req: Request) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await req.json();
  const { content, platform } = body as { content?: string; platform?: string };

  if (!content) {
    return NextResponse.json({ error: "Content is required" }, { status: 400 });
  }

  const analysis = await growthEngine.analyzePostPerformance(content, platform || "instagram");
  return NextResponse.json(analysis);
}
