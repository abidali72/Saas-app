import { NextResponse } from "next/server";

const posts = Array.from({ length: 45 }, (_, i) => ({
  id: `post-${i + 1}`,
  content: [
    "Check out our new product launch! 🚀",
    "10 tips for better social media engagement",
    "We're hiring! Join our team",
    "Behind the scenes of our latest project",
    "Happy Monday! Start your week with motivation",
  ][i % 5],
  author: `User ${(i % 20) + 1}`,
  platforms: ["Twitter", "LinkedIn", "Instagram", "Facebook", "TikTok", "YouTube"].slice(0, (i % 4) + 1),
  status: ["draft", "scheduled", "published", "failed"][i % 4],
  createdAt: new Date(Date.now() - i * 172800000).toISOString(),
}));

export async function GET() {
  return NextResponse.json(posts);
}

export async function DELETE(req: Request) {
  const { searchParams } = new URL(req.url);
  const id = searchParams.get("id");
  if (!id) return NextResponse.json({ error: "Post ID required" }, { status: 400 });
  return NextResponse.json({ success: true, message: `Post ${id} deleted` });
}
