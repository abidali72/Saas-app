import { cookies } from "next/headers";
import { prisma } from "./prisma";
import { randomBytes } from "crypto";

const DEMO_USER_EMAIL = "demo@socialsync.local";

let demoUserCache: {
  id: string;
  email: string;
  name: string | null;
  role: string;
  image: string | null;
} | null = null;

async function getDemoUser() {
  if (demoUserCache) return demoUserCache;

  const user = await prisma.user.upsert({
    where: { email: DEMO_USER_EMAIL },
    update: {},
    create: {
      email: DEMO_USER_EMAIL,
      name: "Demo User",
      role: "admin",
      plan: "pro",
    },
  });

  demoUserCache = {
    id: user.id,
    email: user.email,
    name: user.name,
    role: user.role,
    image: user.image,
  };

  return demoUserCache;
}

export async function auth(): Promise<{
  user: { id: string; email: string; name: string | null; role: string; image: string | null };
} | null> {
  try {
    const cookieStore = await cookies();
    const sessionToken = cookieStore.get("session_token")?.value;

    if (sessionToken) {
      const session = await prisma.session.findUnique({
        where: { sessionToken },
        include: { user: true },
      });

      if (session && session.expires >= new Date()) {
        return {
          user: {
            id: session.user.id,
            email: session.user.email,
            name: session.user.name,
            role: session.user.role,
            image: session.user.image,
          },
        };
      }
    }

    const demoUser = await getDemoUser();
    return {
      user: {
        id: demoUser.id,
        email: demoUser.email,
        name: demoUser.name,
        role: demoUser.role,
        image: demoUser.image,
      },
    };
  } catch {
    return null;
  }
}

export async function createSession(userId: string): Promise<string> {
  const sessionToken = randomBytes(32).toString("hex");
  await prisma.session.create({
    data: {
      sessionToken,
      userId,
      expires: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
    },
  });
  return sessionToken;
}

export async function destroySession(sessionToken: string): Promise<void> {
  try {
    await prisma.session.delete({ where: { sessionToken } });
  } catch {
    // session might already be deleted
  }
}
