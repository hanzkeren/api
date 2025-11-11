import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function DELETE(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const session = await getSession();
  if (!session) return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
  const { id } = await params;
  const [a, b] = [session.user.id, id].sort();
  await prisma.friend.delete({ where: { userAId_userBId: { userAId: a, userBId: b } } }).catch(() => null);
  return NextResponse.json({ success: true });
}
