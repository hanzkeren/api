import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const q = searchParams.get("q") || "";
  if (!q) return NextResponse.json({ success: true, data: { users: [], tournaments: [] } });
  const [users, tournaments] = await Promise.all([
    prisma.user.findMany({
      where: { OR: [{ username: { contains: q, mode: "insensitive" } }, { name: { contains: q, mode: "insensitive" } }, { email: { contains: q, mode: "insensitive" } }] },
      take: 10,
      select: { id: true, username: true, name: true, avatar: true },
    }),
    prisma.tournament.findMany({ where: { OR: [{ name: { contains: q, mode: "insensitive" } }, { description: { contains: q, mode: "insensitive" } }] }, take: 10 }),
  ]);
  return NextResponse.json({ success: true, data: { users, tournaments } });
}

