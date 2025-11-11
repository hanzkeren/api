import { NextRequest, NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const session = await getSession();
  if (!session) return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
  const items = await prisma.notification.findMany({ where: { userId: session.user.id }, orderBy: { createdAt: "desc" } });
  return NextResponse.json({ success: true, data: items });
}

export async function POST(req: NextRequest) {
  const session = await getSession();
  if (!session || session.user.role !== "admin") return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
  const { userId, title, message } = await req.json();
  if (!userId || !title || !message) return NextResponse.json({ success: false, error: "Invalid input" }, { status: 400 });
  const created = await prisma.notification.create({ data: { userId, title, message } });
  return NextResponse.json({ success: true, data: created }, { status: 201 });
}
