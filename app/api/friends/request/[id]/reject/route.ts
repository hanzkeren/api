import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function POST(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const session = await getSession();
  if (!session) return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
  const { id } = await params;
  const reqRow = await prisma.friendRequest.findUnique({ where: { id } });
  if (!reqRow || reqRow.toUserId !== session.user.id || reqRow.status !== "pending") return NextResponse.json({ success: false, error: "Not found or invalid" }, { status: 404 });
  const fr = await prisma.friendRequest.update({ where: { id }, data: { status: "rejected", respondedAt: new Date() } });
  return NextResponse.json({ success: true, data: fr });
}
