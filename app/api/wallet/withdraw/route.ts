import { NextRequest, NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function POST(req: NextRequest) {
  const session = await getSession();
  if (!session) return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
  const { amount } = await req.json();
  if (typeof amount !== "number" || amount <= 0) return NextResponse.json({ success: false, error: "Invalid amount" }, { status: 400 });
  const w = await prisma.wallet.upsert({ where: { userId: session.user.id }, update: {}, create: { userId: session.user.id } });
  if (w.balance < amount) return NextResponse.json({ success: false, error: "Insufficient balance" }, { status: 400 });
  const updated = await prisma.wallet.update({ where: { userId: session.user.id }, data: { balance: { decrement: amount } } });
  await prisma.walletTransaction.create({ data: { userId: session.user.id, type: "withdraw", amount: -amount } });
  return NextResponse.json({ success: true, data: { balance: updated.balance } });
}
