import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/auth";
import { ssePublish } from "@/lib/realtime";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const page = parseInt(searchParams.get("page") || "1");
    const limit = parseInt(searchParams.get("limit") || "10");
    const status = searchParams.get("status") || "";
    const gameType = searchParams.get("gameType") || "";
    const skip = (page - 1) * limit;

    const where: any = { ...(status && { status }), ...(gameType && { gameType }) };

    const [tournaments, total] = await Promise.all([
      prisma.tournament.findMany({
        where,
        skip,
        take: limit,
        include: {
          creator: { select: { id: true, username: true, name: true, avatar: true } },
          participants: {
            include: { user: { select: { id: true, username: true, avatar: true } } },
          },
          _count: { select: { participants: true, matches: true } },
        },
        orderBy: { startDate: "asc" },
      }),
      prisma.tournament.count({ where }),
    ]);

    return NextResponse.json({
      success: true,
      data: tournaments,
      pagination: { page, limit, total, pages: Math.ceil(total / limit) },
    });
  } catch (error) {
    console.error("Tournaments API error:", error);
    return NextResponse.json({ success: false, error: "Internal server error" }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await getSession();
    if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const body = await request.json();
    const { name, description, gameType, maxParticipants, entryFee = 0, prizePool = 0, startDate } = body;

    const tournament = await prisma.tournament.create({
      data: {
        name,
        description,
        gameType,
        maxParticipants,
        entryFee,
        prizePool,
        startDate: new Date(startDate),
        creatorId: session.user.id,
        participants: { create: { userId: session.user.id, status: "registered" } },
      },
      include: {
        creator: { select: { id: true, username: true, name: true } },
        _count: { select: { participants: true } },
      },
    });

    ssePublish("tournaments", { type: "created", tournamentId: tournament.id });

    return NextResponse.json({ success: true, data: tournament }, { status: 201 });
  } catch (error) {
    console.error("Create tournament error:", error);
    return NextResponse.json({ success: false, error: "Failed to create tournament" }, { status: 500 });
  }
}

