import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(req: NextRequest) {
  const { email } = await req.json();
  if (!email) return NextResponse.json({ success: false, error: "Email required" }, { status: 400 });
  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) return NextResponse.json({ success: true });
  const token = Math.random().toString(36).slice(2) + Math.random().toString(36).slice(2);
  const expiresAt = new Date(Date.now() + 1000 * 60 * 15);
  await prisma.verification.create({ data: { identifier: email, value: token, expiresAt } });
  // In production, send this token via email; here we return it for dev/testing
  return NextResponse.json({ success: true, data: { token } });
}

