import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/auth";

export async function POST(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const session = await getSession();
  if (!session) return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
  const { id } = await params;
  const t = await prisma.tournament.update({ where: { id }, data: { status: "cancelled" } });
  return NextResponse.json({ success: true, data: { id: t.id, status: t.status } });
}

