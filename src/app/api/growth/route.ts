import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { growthEngine } from "@/services/growth-engine";

export async function GET() {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const report = await growthEngine.analyzeContentPerformance(session.user.id);
  return NextResponse.json(report);
}
