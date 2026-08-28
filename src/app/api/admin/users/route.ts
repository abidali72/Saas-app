import { NextResponse } from "next/server";

const users = Array.from({ length: 25 }, (_, i) => ({
  id: `${i + 1}`,
  name: `User ${i + 1}`,
  email: `user${i + 1}@example.com`,
  role: i === 0 ? "admin" : "user",
  plan: i % 3 === 0 ? "free" : i % 3 === 1 ? "pro" : "enterprise",
  posts: Math.floor(Math.random() * 100),
  createdAt: new Date(Date.now() - Math.random() * 90 * 86400000).toISOString(),
}));

export async function GET() {
  return NextResponse.json(users);
}
