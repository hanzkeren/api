import { NextRequest, NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function PUT(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const session = await getSession();
  if (!session) return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
  const { id } = await params;
  const res = await prisma.notification.updateMany({ where: { id, userId: session.user.id }, data: { read: true } });
  if (res.count === 0) return NextResponse.json({ success: false, error: "Not found" }, { status: 404 });
  const n = await prisma.notification.findUnique({ where: { id } });
  return NextResponse.json({ success: true, data: n });
}
