import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { encryptPayload } from "@/services/vault";

export async function GET(req: NextRequest) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const credentials = await prisma.platformCredential.findMany({
    where: { userId: session.user.id },
    select: {
      id: true,
      platform: true,
      type: true,
      metadata: true,
      createdAt: true,
      updatedAt: true,
    },
    orderBy: { createdAt: "desc" },
  });

  return NextResponse.json(
    credentials.map((credential) => ({
      ...credential,
      metadata: credential.metadata ? JSON.parse(credential.metadata) : null,
    }))
  );
}

export async function POST(req: Request) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await req.json();
  const { platform, type, username, password, cookies } = body as {
    platform?: string;
    type?: string;
    username?: string;
    password?: string;
    cookies?: string;
  };

  if (!platform || !type) {
    return NextResponse.json({ error: "Platform and type are required" }, { status: 400 });
  }

  const payload = JSON.stringify({ username: username || null, password: password || null, cookies: cookies || null });
  const encryptedPayload = encryptPayload(payload);

  const metadata = JSON.stringify({
    method: type,
    hasCredentials: Boolean(password || username),
    hasCookies: Boolean(cookies),
  });

  const record = await prisma.platformCredential.create({
    data: {
      userId: session.user.id,
      platform,
      type,
      encryptedPayload,
      metadata,
    },
  });

  return NextResponse.json({ id: record.id, platform: record.platform, type: record.type, metadata: JSON.parse(record.metadata || "{}") });
}

export async function DELETE(req: NextRequest) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const id = req.nextUrl.searchParams.get("id");
  if (!id) {
    return NextResponse.json({ error: "Missing credential id" }, { status: 400 });
  }

  await prisma.platformCredential.deleteMany({ where: { id, userId: session.user.id } });
  return NextResponse.json({ success: true });
}
