import { NextRequest, NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const session = await getSession();
  if (!session || session.user.role !== "admin") return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
  const { id } = await params;
  const body = await req.json();
  const updated = await prisma.news.update({ where: { id }, data: { title: body.title, content: body.content } }).catch(() => null);
  if (!updated) return NextResponse.json({ success: false, error: "Not found" }, { status: 404 });
  return NextResponse.json({ success: true, data: updated });
}

export async function DELETE(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const session = await getSession();
  if (!session || session.user.role !== "admin") return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
  const { id } = await params;
  await prisma.news.delete({ where: { id } }).catch(() => null);
  // If already deleted/missing, still return not found
  const exists = await prisma.news.findUnique({ where: { id } });
  if (exists) return NextResponse.json({ success: false, error: "Delete failed" }, { status: 400 });
  return NextResponse.json({ success: true });
}
