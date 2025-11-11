import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/auth";

export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const session = await getSession();
  if (!session) return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
  const { id } = await params;
  const { status } = await req.json();
  if (!status) return NextResponse.json({ success: false, error: "status required" }, { status: 400 });
  const t = await prisma.tournament.update({ where: { id }, data: { status } });
  return NextResponse.json({ success: true, data: { id: t.id, status: t.status } });
}

