import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const q = (searchParams.get("q") || "").toLowerCase();
  const rows = await prisma.team.findMany({ where: q ? { name: { contains: q, mode: "insensitive" } } : {}, take: 50, include: { members: true } });
  return NextResponse.json({ success: true, data: rows });
}
