import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { getMaintenanceMode } from "@/lib/system";

export async function GET() {
  const session = await getSession();
  if (!session || session.user.role !== "admin") return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
  const [users, tournaments, matches] = await Promise.all([
    prisma.user.count(),
    prisma.tournament.count(),
    prisma.match.count(),
  ]);
  return NextResponse.json({ success: true, data: { users, tournaments, matches, maintenance: getMaintenanceMode(), uptime: process.uptime() } });
}

