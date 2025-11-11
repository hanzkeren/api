import { NextRequest, NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const session = await getSession();
  const { id } = await params;
  if (!session) return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
  const rows = await prisma.userAchievement.findMany({ where: { userId: id }, include: { achievement: true } });
  const data = rows.map((r) => ({ id: r.achievement.id, title: r.achievement.title, description: r.achievement.description }));
  return NextResponse.json({ success: true, data });
}
