import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/auth";

export async function GET() {
  const session = await getSession();
  if (!session || session.user.role !== "admin") return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
  // Rough retention metric: users with > 1 match in last 30 days
  const since = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);
  const rows = await prisma.matchParticipant.groupBy({ by: ["userId"], _count: { userId: true }, where: { match: { createdAt: { gte: since } } } }).catch(() => [] as any);
  const retained = rows.filter((r: any) => r._count.userId > 1).length;
  const totalActive = rows.length;
  return NextResponse.json({ success: true, data: { retained, totalActive, rate: totalActive ? retained / totalActive : 0 } });
}

