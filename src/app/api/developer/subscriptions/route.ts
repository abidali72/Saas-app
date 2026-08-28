import { NextResponse } from "next/server";

export async function GET() {
  const subscriptions = Array.from({ length: 60 }, (_, i) => ({
    id: `sub-${i + 1}`,
    name: `User ${i + 1}`,
    plan: ["free", "pro", "enterprise"][i % 3],
    status: i % 8 === 0 ? "past_due" : i % 12 === 0 ? "canceled" : "active",
    amount: i % 3 === 0 ? 0 : i % 3 === 1 ? 29 : 99,
    startedAt: new Date(Date.now() - Math.random() * 180 * 86400000).toISOString(),
    renewsAt: new Date(Date.now() + Math.random() * 30 * 86400000).toISOString(),
  }));

  const stats = {
    free: { users: 405, revenue: 0, price: 0 },
    pro: { users: 320, revenue: 9280, price: 29 },
    enterprise: { users: 125, revenue: 12375, price: 99 },
    totalMRR: 21655,
  };

  return NextResponse.json({ subscriptions, stats });
}
