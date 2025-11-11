import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/auth";

export async function GET() {
  const session = await getSession();
  if (!session || session.user.role !== "admin") return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
  const [total, banned, byRole] = await Promise.all([
    prisma.user.count(),
    prisma.user.count({ where: { status: "banned" } }),
    prisma.user.groupBy({ by: ["role"], _count: { role: true } }).catch(() => [] as any),
  ]);
  return NextResponse.json({ success: true, data: { total, banned, byRole } });
}

