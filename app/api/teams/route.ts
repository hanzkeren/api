import { NextRequest, NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const data = await prisma.team.findMany({ include: { members: { select: { userId: true, role: true } } }, orderBy: { createdAt: "desc" } });
  return NextResponse.json({ success: true, data });
}

export async function POST(req: NextRequest) {
  const session = await getSession();
  if (!session) return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
  const { name } = await req.json();
  if (!name) return NextResponse.json({ success: false, error: "name required" }, { status: 400 });
  const team = await prisma.team.create({ data: { name, leaderId: session.user.id, members: { create: { userId: session.user.id, role: "leader" } } } });
  return NextResponse.json({ success: true, data: team }, { status: 201 });
}
