import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function POST(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const session = await getSession();
  if (!session || session.user.role !== "admin") return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
  const { id } = await params;
  const exists = await prisma.achievement.findUnique({ where: { id } });
  if (!exists) return NextResponse.json({ success: false, error: "Achievement not found" }, { status: 404 });
  await prisma.userAchievement.upsert({ where: { userId_achievementId: { userId: session.user.id, achievementId: id } }, update: {}, create: { userId: session.user.id, achievementId: id } });
  return NextResponse.json({ success: true });
}
