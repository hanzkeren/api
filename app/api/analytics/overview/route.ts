import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/auth";

export async function GET() {
  const session = await getSession();
  if (!session || session.user.role !== "admin") return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
  const [users, activeTournaments, upcomingTournaments, matches] = await Promise.all([
    prisma.user.count(),
    prisma.tournament.count({ where: { status: "active" } }),
    prisma.tournament.count({ where: { status: "upcoming" } }),
    prisma.match.count(),
  ]);
  return NextResponse.json({ success: true, data: { users, activeTournaments, upcomingTournaments, matches } });
}

