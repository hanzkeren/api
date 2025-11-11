import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const session = await getSession();
  if (!session) return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
  const items = await prisma.notification.findMany({ where: { userId: session.user.id, read: false }, orderBy: { createdAt: "desc" } });
  return NextResponse.json({ success: true, data: items });
}
