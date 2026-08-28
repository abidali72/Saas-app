import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const posts = await prisma.post.findMany({
    where: { userId: session.user.id },
    include: {
      postPlatforms: true,
      mediaFiles: true,
    },
    orderBy: { createdAt: "desc" },
  });

  return NextResponse.json(posts);
}

export async function POST(req: Request) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await req.json();
  const { content, mediaUrls, status, scheduledAt, postPlatforms } = body as {
    content?: string;
    mediaUrls?: string[];
    status?: string;
    scheduledAt?: string | null;
    postPlatforms?: { platform: string; status: string }[];
  };

  const post = await prisma.post.create({
    data: {
      content: content ?? "",
      mediaUrls: JSON.stringify(mediaUrls ?? []),
      status: status ?? "draft",
      scheduledAt: scheduledAt ? new Date(scheduledAt) : null,
      userId: session.user.id,
      postPlatforms: {
        create: (postPlatforms ?? []).map((pp: { platform: string; status: string }) => ({
          platform: pp.platform,
          status: pp.status,
        })),
      },
      mediaFiles: {
        create: (mediaUrls ?? []).map((url: string) => ({
          url,
          type: url.match(/\.(mp4|mov|avi)$/i) ? "video" : "image",
          size: 0,
          name: url.split("/").pop() ?? "file",
        })),
      },
    },
    include: {
      postPlatforms: true,
      mediaFiles: true,
    },
  });

  return NextResponse.json(post, { status: 201 });
}
