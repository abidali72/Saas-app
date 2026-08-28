import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const { content, platform } = await req.json();
  const limit = platform === "twitter" ? 280 : platform === "tiktok" ? 150 : 5000;
  const optimized = content.length > limit ? content.slice(0, limit - 3) + "..." : content + `\n\nOptimized for ${platform}`;
  return NextResponse.json({ content: optimized });
}
