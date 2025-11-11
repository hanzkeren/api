import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/auth";

export async function GET() {
  const session = await getSession();
  if (!session || session.user.role !== "admin") return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
  const agg = await prisma.tournament.aggregate({ _sum: { prizePool: true, entryFee: true } }).catch(() => ({ _sum: { prizePool: 0, entryFee: 0 } } as any));
  return NextResponse.json({ success: true, data: { prizePool: agg._sum.prizePool || 0, entryFee: agg._sum.entryFee || 0 } });
}

