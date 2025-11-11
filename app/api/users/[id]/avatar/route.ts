import { NextRequest, NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const session = await getSession();
  const { id } = await params;
  if (!session || (session.user.id !== id && session.user.role !== "admin")) return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
  const { avatarUrl } = await req.json();
  if (!avatarUrl) return NextResponse.json({ success: false, error: "avatarUrl required" }, { status: 400 });
  const updated = await prisma.user.update({ where: { id }, data: { avatar: avatarUrl } });
  return NextResponse.json({ success: true, data: { id: updated.id, avatar: updated.avatar } });
}

