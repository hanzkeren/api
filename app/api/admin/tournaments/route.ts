import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const session = await getSession();
  if (!session || session.user.role !== "admin") return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
  const rows = await prisma.tournament.findMany({ include: { _count: { select: { participants: true, matches: true } } }, orderBy: { createdAt: "desc" } });
  return NextResponse.json({ success: true, data: rows });
}

