import { NextRequest, NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function PUT(req: NextRequest) {
  const session = await getSession();
  if (!session) return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
  try {
    const body = await req.json();
    const allowed = (({ name, avatar, bio, countryCode }) => ({ name, avatar, bio, countryCode }))(body);
    const updated = await prisma.user.update({ where: { id: session.user.id }, data: allowed });
    return NextResponse.json({ success: true, data: { id: updated.id, name: updated.name, avatar: updated.avatar, bio: updated.bio, countryCode: updated.countryCode } });
  } catch (e) {
    return NextResponse.json({ success: false, error: "Update failed" }, { status: 400 });
  }
}

