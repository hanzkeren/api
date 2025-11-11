import { NextRequest, NextResponse } from "next/server";
import { setMaintenanceMode, getMaintenanceMode } from "@/lib/system";
import { getSession } from "@/lib/auth";

export async function POST(req: NextRequest) {
  const session = await getSession();
  if (!session || session.user.role !== "admin") return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
  const { enabled } = await req.json();
  if (typeof enabled !== "boolean") return NextResponse.json({ success: false, error: "enabled boolean required" }, { status: 400 });
  setMaintenanceMode(enabled);
  return NextResponse.json({ success: true, data: { maintenance: getMaintenanceMode() } });
}

