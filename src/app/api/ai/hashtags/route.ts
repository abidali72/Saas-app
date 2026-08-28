import { NextResponse } from "next/server";

export async function POST() {
  const tags = ["socialmedia", "contentcreator", "marketing", "digitalmarketing", "growth", "branding", "trending", "viral"];
  return NextResponse.json({ hashtags: tags.sort(() => Math.random() - 0.5).slice(0, 5) });
}
