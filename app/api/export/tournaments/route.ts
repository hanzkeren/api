import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/auth";

export async function GET() {
  const session = await getSession();
  if (!session || session.user.role !== "admin") return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
  const rows = await prisma.tournament.findMany({
    include: { _count: { select: { participants: true, matches: true } } },
    orderBy: { createdAt: "desc" },
  });
  return NextResponse.json({ success: true, data: rows });
}

