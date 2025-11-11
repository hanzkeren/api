import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const session = await getSession();
  if (!session) return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
  const w = await prisma.wallet.upsert({ where: { userId: session.user.id }, update: {}, create: { userId: session.user.id } });
  return NextResponse.json({ success: true, data: { balance: w.balance } });
}
