import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function POST(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;
  const post = await prisma.post.findFirst({
    where: { id, userId: session.user.id },
    include: { postPlatforms: true },
  });

  if (!post) {
    return NextResponse.json({ error: "Post not found" }, { status: 404 });
  }

  const body = await req.json();
  const scheduledAt = body.scheduledAt ? new Date(body.scheduledAt) : null;

  await prisma.post.update({
    where: { id },
    data: { status: "scheduled", scheduledAt },
  });

  return NextResponse.json({ success: true, id, status: "scheduled", scheduledAt: scheduledAt?.toISOString() ?? null });
}
