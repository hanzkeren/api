import { NextRequest, NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function POST(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const session = await getSession();
  if (!session) return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
  const { id } = await params;
  const t = await prisma.tournament.findUnique({ where: { id } });
  if (!t) return NextResponse.json({ success: false, error: "Tournament not found" }, { status: 404 });
  const amount = t.entryFee || 0;
  try {
    if (amount > 0) {
      const w = await prisma.wallet.upsert({ where: { userId: session.user.id }, update: {}, create: { userId: session.user.id } });
      if (w.balance < amount) return NextResponse.json({ success: false, error: "Insufficient balance" }, { status: 400 });
      await prisma.$transaction([
        prisma.wallet.update({ where: { userId: session.user.id }, data: { balance: { decrement: amount } } }),
        prisma.walletTransaction.create({ data: { userId: session.user.id, type: "payment", amount: -amount, meta: { tournamentId: id } } }),
      ]);
    }
    const p = await prisma.payment.create({ data: { userId: session.user.id, tournamentId: id, amount, status: "paid" } });
    return NextResponse.json({ success: true, data: p }, { status: 201 });
  } catch (e: any) {
    const p = await prisma.payment.create({ data: { userId: session.user.id, tournamentId: id, amount, status: "failed" } });
    return NextResponse.json({ success: false, error: e?.message || "Payment failed", data: p }, { status: 400 });
  }
}
