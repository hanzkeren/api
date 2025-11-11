import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { loginWithEmail } from "@/lib/auth";

const schema = z.object({ email: z.string().email(), password: z.string().min(6) });

export async function POST(req: NextRequest) {
  try {
    const json = await req.json();
    const { email, password } = schema.parse(json);
    const user = await loginWithEmail({ email, password });
    return NextResponse.json({ success: true, data: { id: user.id, email: user.email, username: user.username } });
  } catch (e: any) {
    return NextResponse.json({ success: false, error: e?.message ?? "Login failed" }, { status: 400 });
  }
}

