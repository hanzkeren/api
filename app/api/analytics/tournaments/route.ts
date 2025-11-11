import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/auth";

export async function GET() {
  const session = await getSession();
  if (!session || session.user.role !== "admin") return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
  const [total, byStatus] = await Promise.all([
    prisma.tournament.count(),
    prisma.tournament.groupBy({ by: ["status"], _count: { status: true } }).catch(() => [] as any),
  ]);
  return NextResponse.json({ success: true, data: { total, byStatus } });
}

