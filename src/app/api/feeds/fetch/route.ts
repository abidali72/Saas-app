import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { contentIngester } from "@/services/content-ingester";

export async function POST(req: Request) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await req.json();
  const { url, platforms } = body as { url?: string; platforms?: string[] };

  if (!url) {
    return NextResponse.json({ error: "Feed URL is required" }, { status: 400 });
  }

  const entries = await contentIngester.fetchFeed(url);
  const processed = await Promise.all(
    entries.slice(0, 5).map((entry) => contentIngester.processEntry(entry, platforms || []))
  );

  return NextResponse.json({ entries: processed });
}
