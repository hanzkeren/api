import { NextRequest, NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const rows = await prisma.cup.findMany({ include: { participants: true }, orderBy: { createdAt: "desc" } });
  return NextResponse.json({ success: true, data: rows });
}

export async function POST(req: NextRequest) {
  const session = await getSession();
  if (!session || session.user.role !== "admin") return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
  const { name, description } = await req.json();
  if (!name) return NextResponse.json({ success: false, error: "name required" }, { status: 400 });
  const created = await prisma.cup.create({ data: { name, description } });
  return NextResponse.json({ success: true, data: created }, { status: 201 });
}
