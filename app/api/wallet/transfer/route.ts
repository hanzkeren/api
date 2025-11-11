import { NextRequest, NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function POST(req: NextRequest) {
  const session = await getSession();
  if (!session) return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
  const { toUserId, amount } = await req.json();
  if (!toUserId || typeof amount !== "number" || amount <= 0) return NextResponse.json({ success: false, error: "Invalid input" }, { status: 400 });
  const from = await prisma.wallet.upsert({ where: { userId: session.user.id }, update: {}, create: { userId: session.user.id } });
  const to = await prisma.wallet.upsert({ where: { userId: toUserId }, update: {}, create: { userId: toUserId } });
  if (from.balance < amount) return NextResponse.json({ success: false, error: "Insufficient balance" }, { status: 400 });
  await prisma.$transaction([
    prisma.wallet.update({ where: { userId: session.user.id }, data: { balance: { decrement: amount } } }),
    prisma.wallet.update({ where: { userId: toUserId }, data: { balance: { increment: amount } } }),
    prisma.walletTransaction.create({ data: { userId: session.user.id, type: "transfer_out", amount: -amount, relatedUserId: toUserId } }),
    prisma.walletTransaction.create({ data: { userId: toUserId, type: "transfer_in", amount: amount, relatedUserId: session.user.id } }),
  ]);
  const updated = await prisma.wallet.findUnique({ where: { userId: session.user.id } });
  return NextResponse.json({ success: true, data: { balance: updated?.balance ?? 0 } });
}
