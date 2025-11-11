import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/auth";

export async function POST(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const session = await getSession();
  if (!session) return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
  const { id } = await params;
  const updated = await prisma.match.update({ where: { id }, data: { status: "completed", completedAt: new Date() } });
  return NextResponse.json({ success: true, data: { id: updated.id, status: updated.status, completedAt: updated.completedAt } });
}

