import { NextRequest, NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const items = await prisma.news.findMany({ orderBy: { createdAt: "desc" } });
  return NextResponse.json({ success: true, data: items });
}

export async function POST(req: NextRequest) {
  const session = await getSession();
  if (!session || session.user.role !== "admin") return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
  const { title, content } = await req.json();
  if (!title || !content) return NextResponse.json({ success: false, error: "Invalid input" }, { status: 400 });
  const item = await prisma.news.create({ data: { title, content, authorId: session.user.id } });
  return NextResponse.json({ success: true, data: item }, { status: 201 });
}
