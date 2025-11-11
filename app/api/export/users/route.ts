import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/auth";

export async function GET() {
  const session = await getSession();
  if (!session || session.user.role !== "admin") return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
  const users = await prisma.user.findMany({
    select: { id: true, email: true, username: true, name: true, role: true, status: true, createdAt: true },
    orderBy: { createdAt: "desc" },
  });
  return NextResponse.json({ success: true, data: users });
}

