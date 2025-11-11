import { NextRequest, NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const session = await getSession();
  if (!session) return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
  const rows = await prisma.friend.findMany({ where: { OR: [{ userAId: session.user.id }, { userBId: session.user.id }] } });
  const friendIds = rows.map((r) => (r.userAId === session.user.id ? r.userBId : r.userAId));
  return NextResponse.json({ success: true, data: friendIds });
}

export async function POST(req: NextRequest) {
  const session = await getSession();
  if (!session) return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
  const { toUserId } = await req.json();
  if (!toUserId) return NextResponse.json({ success: false, error: "toUserId required" }, { status: 400 });
  const fr = await prisma.friendRequest.create({ data: { fromUserId: session.user.id, toUserId } });
  return NextResponse.json({ success: true, data: fr }, { status: 201 });
}
