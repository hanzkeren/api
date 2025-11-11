import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";

export async function GET() {
  const session = await getSession();
  if (!session || session.user.role !== "admin") return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
  // Simple placeholder metrics
  const metrics = {
    uptime: process.uptime(),
    memory: process.memoryUsage(),
  };
  return NextResponse.json({ success: true, data: metrics });
}
