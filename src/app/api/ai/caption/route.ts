import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const { prompt, platform } = await req.json();
  await new Promise((r) => setTimeout(r, 800));
  const captions = [
    `✨ ${prompt}\n\nReady to take your content to the next level? We're excited to share this with you today! 🚀`,
    `🔥 Check this out! ${prompt}\n\nWe've been working hard on this and can't wait to hear your thoughts. 💬`,
    `💡 ${prompt}\n\nHere's something we think you'll love. Save this for later! 📌`,
  ];
  return NextResponse.json({ caption: captions[Math.floor(Math.random() * captions.length)] });
}
