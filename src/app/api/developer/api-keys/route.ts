import { NextResponse } from "next/server";

export async function GET() {
  const keys = Array.from({ length: 15 }, (_, i) => ({
    id: `key-${i + 1}`,
    name: `Key ${i + 1}`,
    platform: ["Twitter", "LinkedIn", "Instagram", "Facebook", "YouTube"][i % 5],
    key: `sk_${Math.random().toString(36).substring(2, 34)}`,
    createdBy: `User ${(i % 10) + 1}`,
    createdAt: new Date(Date.now() - Math.random() * 90 * 86400000).toISOString(),
    lastUsed: i % 3 === 0 ? null : new Date(Date.now() - Math.random() * 30 * 86400000).toISOString(),
    active: i % 7 !== 0,
  }));
  return NextResponse.json(keys);
}

export async function POST() {
  const newKey = {
    id: `key-${Date.now()}`,
    name: "New API Key",
    platform: "custom",
    key: `sk_${Array.from({ length: 32 }, () => Math.random().toString(36)[2]).join("")}`,
    createdBy: "developer",
    createdAt: new Date().toISOString(),
    lastUsed: null,
    active: true,
  };
  return NextResponse.json(newKey, { status: 201 });
}
