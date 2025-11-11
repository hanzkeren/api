import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";

// Placeholder: no persistent audit logs yet
export async function GET() {
  const session = await getSession();
  if (!session || session.user.role !== "admin") return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
  return NextResponse.json({ success: true, data: [] });
}

