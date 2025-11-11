import { NextRequest, NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const team = await prisma.team.findUnique({ where: { id }, include: { members: { include: { user: { select: { id: true, username: true, avatar: true } } } } } });
  if (!team) return NextResponse.json({ success: false, error: "Not found" }, { status: 404 });
  return NextResponse.json({ success: true, data: team });
}

export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const session = await getSession();
  if (!session) return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
  const { id } = await params;
  const { name } = await req.json();
  const team = await prisma.team.findUnique({ where: { id } });
  if (!team || team.leaderId !== session.user.id) return NextResponse.json({ success: false, error: "Not found or not leader" }, { status: 404 });
  const updated = await prisma.team.update({ where: { id }, data: { name } });
  return NextResponse.json({ success: true, data: updated });
}
