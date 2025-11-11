import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import bcrypt from "bcryptjs";

export async function POST(req: NextRequest) {
  const { token, password } = await req.json();
  if (!token || !password) return NextResponse.json({ success: false, error: "Invalid input" }, { status: 400 });
  const record = await prisma.verification.findFirst({ where: { value: token } });
  if (!record) return NextResponse.json({ success: false, error: "Invalid token" }, { status: 400 });
  if (record.expiresAt < new Date()) return NextResponse.json({ success: false, error: "Token expired" }, { status: 400 });
  const user = await prisma.user.findUnique({ where: { email: record.identifier } });
  if (!user) return NextResponse.json({ success: false, error: "User not found" }, { status: 404 });
  const passwordHash = await bcrypt.hash(password, 10);
  await prisma.user.update({ where: { id: user.id }, data: { passwordHash } });
  await prisma.verification.delete({ where: { id: record.id } });
  return NextResponse.json({ success: true });
}

