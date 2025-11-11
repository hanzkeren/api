import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const session = await getSession();
  if (!session || session.user.role !== "admin") return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
  const users = await prisma.user.findMany({ select: { id: true, username: true, email: true, role: true, status: true, createdAt: true }, orderBy: { createdAt: "desc" } });
  return NextResponse.json({ success: true, data: users });
}

