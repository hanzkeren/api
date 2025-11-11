import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/auth";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const page = parseInt(searchParams.get("page") || "1");
    const limit = parseInt(searchParams.get("limit") || "20");
    const tournamentId = searchParams.get("tournamentId") || undefined;
    const skip = (page - 1) * limit;

    const where: any = { ...(tournamentId ? { tournamentId } : {}) };
    const [matches, total] = await Promise.all([
      prisma.match.findMany({
        where,
        skip,
        take: limit,
        include: { participants: { include: { user: { select: { id: true, username: true } } } } },
        orderBy: [{ roundNumber: "asc" }, { matchNumber: "asc" }],
      }),
      prisma.match.count({ where }),
    ]);
    return NextResponse.json({ success: true, data: matches, pagination: { page, limit, total, pages: Math.ceil(total / limit) } });
  } catch (e) {
    return NextResponse.json({ success: false, error: "Server error" }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  try {
    const body = await req.json();
    const { tournamentId, roundNumber, matchNumber, participantIds } = body as {
      tournamentId?: string;
      roundNumber: number;
      matchNumber: number;
      participantIds: string[];
    };
    const created = await prisma.match.create({
      data: {
        tournamentId,
        roundNumber,
        matchNumber,
        participants: { create: participantIds.map((userId) => ({ userId })) },
      },
      include: { participants: true },
    });
    return NextResponse.json({ success: true, data: created }, { status: 201 });
  } catch (e) {
    return NextResponse.json({ success: false, error: "Create failed" }, { status: 400 });
  }
}

