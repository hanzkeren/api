import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { registerWithEmail } from "@/lib/auth";

const schema = z.object({
  email: z.string().email(),
  username: z.string().min(3),
  password: z.string().min(6),
  name: z.string().optional(),
});

export async function POST(req: NextRequest) {
  try {
    const json = await req.json();
    const { email, username, password, name } = schema.parse(json);
    const user = await registerWithEmail({ email, username, password, name });
    return NextResponse.json({ success: true, user: { id: user.id, email: user.email, username: user.username } }, { status: 201 });
  } catch (e: any) {
    return NextResponse.json({ success: false, error: e?.message ?? "Registration failed" }, { status: 400 });
  }
}

