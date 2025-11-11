import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { getMaintenanceMode } from "@/lib/system";

export async function GET() {
  const session = await getSession();
  if (!session || session.user.role !== "admin") return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
  return NextResponse.json({ success: true, data: { sseChannels: ["leaderboard", "tournaments"], maintenance: getMaintenanceMode() } });
}

