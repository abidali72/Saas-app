import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";

export async function GET() {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const mockLogs = Array.from({ length: 20 }, (_, i) => ({
    id: `log_${i}`,
    jobId: `job_${Math.floor(i / 3)}`,
    platform: ["facebook", "instagram", "twitter", "linkedin", "tiktok", "telegram", "discord"][i % 7],
    action: ["publish", "upload", "auth", "navigate", "submit"][i % 5],
    status: ["success", "success", "success", "success", "failed", "running"][i % 6] as "success" | "failed" | "running",
    message: [
      "Post published to Facebook successfully",
      "Media uploaded to Instagram",
      "OAuth token refreshed",
      "Navigated to composer page",
      "Content submitted for review",
      "Rate limit exceeded, retrying in 60s",
      "Browser session started",
    ][i % 7],
    timestamp: new Date(Date.now() - i * 3600000).toISOString(),
    duration: Math.floor(Math.random() * 5000) + 500,
  }));

  return NextResponse.json({ logs: mockLogs });
}
