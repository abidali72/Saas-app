import { NextResponse } from "next/server";

export async function GET() {
  const users = Array.from({ length: 50 }, (_, i) => ({
    id: `${i + 1}`,
    name: `User ${i + 1}`,
    email: `user${i + 1}@example.com`,
    role: i === 0 ? "admin" : i % 10 === 0 ? "developer" : "user",
    plan: i % 3 === 0 ? "free" : i % 3 === 1 ? "pro" : "enterprise",
    posts: Math.floor(Math.random() * 200),
    platforms: Math.floor(Math.random() * 8),
    createdAt: new Date(Date.now() - Math.random() * 180 * 86400000).toISOString(),
    suspended: i === 3 || i === 17,
  }));
  return NextResponse.json(users);
}

export async function DELETE(req: Request) {
  const { searchParams } = new URL(req.url);
  const id = searchParams.get("id");
  if (!id) return NextResponse.json({ error: "User ID required" }, { status: 400 });
  return NextResponse.json({ success: true, message: `User ${id} deleted` });
}
