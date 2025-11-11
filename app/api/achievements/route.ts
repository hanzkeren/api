import { NextRequest, NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const session = await getSession();
  if (!session) return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
  const rows = await prisma.achievement.findMany({ orderBy: { title: "asc" } });
  return NextResponse.json({ success: true, data: rows });
}

export async function POST(req: NextRequest) {
  const session = await getSession();
  if (!session || session.user.role !== "admin") return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
  const { title, description } = await req.json();
  if (!title) return NextResponse.json({ success: false, error: "title required" }, { status: 400 });
  const a = await prisma.achievement.create({ data: { title, description } });
  return NextResponse.json({ success: true, data: a }, { status: 201 });
}
