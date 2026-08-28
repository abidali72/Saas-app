import { NextResponse } from "next/server";

const platforms = [
  "Twitter", "LinkedIn", "Instagram", "Facebook", "YouTube", "TikTok",
  "Pinterest", "Snapchat", "Threads", "Reddit", "Tumblr", "Vimeo",
  "Dailymotion", "Behance", "Dribbble", "Medium", "Imgur", "Flickr",
];

const connections = Array.from({ length: 60 }, (_, i) => ({
  id: `conn-${i + 1}`,
  platform: platforms[i % platforms.length],
  username: `user_${(i % 20) + 1}_${platforms[i % platforms.length].toLowerCase()}`,
  displayName: `User ${(i % 20) + 1}`,
  userId: `user-${(i % 20) + 1}`,
  status: i % 7 === 0 ? "expired" : i % 11 === 0 ? "error" : "connected",
  connectedAt: new Date(Date.now() - Math.random() * 120 * 86400000).toISOString(),
  postsPublished: Math.floor(Math.random() * 150),
}));

export async function GET() {
  return NextResponse.json(connections);
}

export async function DELETE(req: Request) {
  const { searchParams } = new URL(req.url);
  const id = searchParams.get("id");
  if (!id) return NextResponse.json({ error: "Connection ID required" }, { status: 400 });
  return NextResponse.json({ success: true, message: `Connection ${id} disconnected` });
}
