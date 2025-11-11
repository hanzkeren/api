import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function POST(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const session = await getSession();
  if (!session) return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
  const { id } = await params;
  const team = await prisma.team.findUnique({ where: { id } });
  if (!team) return NextResponse.json({ success: false, error: "Not found" }, { status: 404 });
  await prisma.teamMember.upsert({ where: { teamId_userId: { teamId: id, userId: session.user.id } }, update: {}, create: { teamId: id, userId: session.user.id, role: "member" } });
  const updated = await prisma.team.findUnique({ where: { id }, include: { members: true } });
  return NextResponse.json({ success: true, data: updated });
}
