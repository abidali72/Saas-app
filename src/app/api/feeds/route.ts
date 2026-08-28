import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { contentIngester } from "@/services/content-ingester";

export async function GET() {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  return NextResponse.json({ feeds: contentIngester.getFeeds() });
}

export async function POST(req: Request) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await req.json();
  const { name, url, category, autoPost, platforms, interval } = body as {
    name?: string; url?: string; category?: string;
    autoPost?: boolean; platforms?: string[]; interval?: number;
  };

  if (!name || !url) {
    return NextResponse.json({ error: "Name and URL are required" }, { status: 400 });
  }

  const feed = {
    id: `feed_${Date.now()}`, name, url, category: category || "general",
    autoPost: autoPost || false, platforms: platforms || [], interval: interval || 360,
  };

  contentIngester.addFeed(feed);
  return NextResponse.json(feed, { status: 201 });
}

export async function DELETE(req: Request) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { searchParams } = new URL(req.url);
  const id = searchParams.get("id");
  if (!id) {
    return NextResponse.json({ error: "Feed ID required" }, { status: 400 });
  }

  contentIngester.removeFeed(id);
  return NextResponse.json({ success: true });
}
