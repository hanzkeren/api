import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/auth";

type ResultParticipant = { userId: string; score: number; position?: number };

export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const session = await getSession();
  if (!session) return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
  const { id } = await params;
  const { participants } = (await req.json()) as { participants: ResultParticipant[] };
  if (!Array.isArray(participants)) return NextResponse.json({ success: false, error: "participants required" }, { status: 400 });
  await Promise.all(
    participants.map((p) =>
      prisma.matchParticipant.update({
        where: { matchId_userId: { matchId: id, userId: p.userId } },
        data: { score: p.score, position: p.position ?? null, status: p.position === 1 ? "won" : "participated" },
      })
    )
  );
  return NextResponse.json({ success: true });
}

