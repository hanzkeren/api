import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";

export async function GET() {
  const session = await getSession();
  if (!session || session.user.role !== "admin") return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
  // Redis not configured in this project; report unavailable
  return NextResponse.json({ success: false, error: "redis not configured" }, { status: 503 });
}
