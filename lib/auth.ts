import { cookies, headers } from "next/headers";
import { SignJWT, jwtVerify } from "jose";
import { prisma } from "@/lib/prisma";
import bcrypt from "bcryptjs";

// Optional BetterAuth placeholder export to satisfy consumers
// If you integrate BetterAuth, you can replace below with the real instance
export const betterAuth = undefined as unknown as Record<string, unknown> | undefined;

const JWT_NAME = "gp_session";
const JWT_ISSUER = "gaming-platform";

function getSecret() {
  const secret = process.env.JWT_SECRET;
  if (!secret) throw new Error("JWT_SECRET is not set");
  return new TextEncoder().encode(secret);
}

export type SessionUser = {
  id: string;
  email: string;
  username: string;
  role: string;
  name?: string | null;
  avatar?: string | null;
};

export type Session = {
  user: SessionUser;
  exp: number;
};

export async function createSessionCookie(user: SessionUser) {
  const exp = Math.floor(Date.now() / 1000) + 60 * 60 * 24 * 7; // 7 days
  const token = await new SignJWT({ user })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setIssuer(JWT_ISSUER)
    .setExpirationTime(exp)
    .sign(getSecret());

  const c = await cookies();
  c.set(JWT_NAME, token, {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    secure: process.env.NODE_ENV === "production",
    maxAge: 60 * 60 * 24 * 7,
  });
}

export async function clearSessionCookie() {
  const c = await cookies();
  c.delete(JWT_NAME);
}

export async function getSession(): Promise<Session | null> {
  // Dev override via header for testing
  const h = await headers();
  const devUser = h.get("x-demo-user");
  if (process.env.NODE_ENV !== "production" && devUser) {
    try {
      const parsed = JSON.parse(devUser);
      return { user: parsed, exp: Math.floor(Date.now() / 1000) + 60 * 15 };
    } catch {}
  }

  const c = await cookies();
  const token = c.get(JWT_NAME)?.value;
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, getSecret(), { issuer: JWT_ISSUER });
    const user = payload.user as SessionUser;
    return { user, exp: payload.exp ?? 0 } as Session;
  } catch {
    return null;
  }
}

export async function registerWithEmail({
  email,
  username,
  password,
  name,
}: {
  email: string;
  username: string;
  password: string;
  name?: string;
}) {
  const existing = await prisma.user.findFirst({ where: { OR: [{ email }, { username }] } });
  if (existing) throw new Error("User already exists");
  const passwordHash = await bcrypt.hash(password, 10);
  const user = await prisma.user.create({
    data: { email, username, name, passwordHash, statistics: { create: {} } },
  });
  await createSessionCookie({
    id: user.id,
    email: user.email,
    username: user.username,
    role: user.role,
    name: user.name,
    avatar: user.avatar,
  });
  return user;
}

export async function loginWithEmail({
  email,
  password,
}: {
  email: string;
  password: string;
}) {
  const user = await prisma.user.findUnique({ where: { email } });
  if (!user || !user.passwordHash) throw new Error("Invalid credentials");
  const ok = await bcrypt.compare(password, user.passwordHash);
  if (!ok) throw new Error("Invalid credentials");
  await createSessionCookie({
    id: user.id,
    email: user.email,
    username: user.username,
    role: user.role,
    name: user.name,
    avatar: user.avatar,
  });
  return user;
}
