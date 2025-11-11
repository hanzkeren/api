import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/auth";

export async function GET() {
  const session = await getSession();
  if (!session || session.user.role !== "admin") return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
  // Approximate engagement via matches participated in last 30 days
  const since = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);
  const rows = await prisma.matchParticipant.groupBy({ by: ["userId"], _count: { userId: true }, where: { match: { createdAt: { gte: since } } } }).catch(() => [] as any);
  return NextResponse.json({ success: true, data: rows });
}

