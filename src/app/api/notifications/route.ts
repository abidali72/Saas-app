import { NextResponse } from "next/server";

const notifications = [
  { id: "1", type: "post", message: "Your post was published successfully on Twitter", read: false, createdAt: new Date(Date.now() - 3600000).toISOString() },
  { id: "2", type: "comment", message: "New comment on your Instagram post", read: false, createdAt: new Date(Date.now() - 7200000).toISOString() },
  { id: "3", type: "system", message: "Your LinkedIn account connection is about to expire", read: true, createdAt: new Date(Date.now() - 86400000).toISOString() },
  { id: "4", type: "post", message: "Scheduled post published on Facebook", read: true, createdAt: new Date(Date.now() - 172800000).toISOString() },
];

export async function GET() {
  return NextResponse.json(notifications);
}

export async function PUT(req: Request) {
  const { id } = await req.json();
  return NextResponse.json({ success: true, id, read: true });
}
