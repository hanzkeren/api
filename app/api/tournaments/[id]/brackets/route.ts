import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

type BracketUser = { id: string; username: string; name?: string | null; avatar?: string | null };
type SeedParticipant = { seed: number; user: BracketUser };
type SourceRef = { type: "winner"; fromRound: number; fromMatch: number };
type BracketParticipant = SeedParticipant | SourceRef | null; // null represents a BYE

function nextPowerOfTwo(n: number) {
  if (n <= 1) return 1;
  let p = 1;
  while (p < n) p <<= 1;
  return p;
}

// Generate standard single-elimination seeding positions
// Example for 8: [1,8,4,5,2,7,3,6] => pairs: (1v8),(4v5),(2v7),(3v6)
function generateSeedingPositions(size: number): number[] {
  if (size === 1) return [1];
  let positions = [1, 2];
  while (positions.length < size) {
    const newSize = positions.length * 2;
    const expanded: number[] = [];
    for (const p of positions) {
      expanded.push(p, newSize + 1 - p);
    }
    positions = expanded;
  }
  return positions;
}

export async function GET(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  // If matches already exist for this tournament, return them grouped by rounds
  const existingMatches = await prisma.match.findMany({
    where: { tournamentId: id },
    include: {
      participants: {
        include: { user: { select: { id: true, username: true, name: true, avatar: true } } },
      },
    },
    orderBy: [{ roundNumber: "asc" }, { matchNumber: "asc" }],
  });

  if (existingMatches.length > 0) {
    const roundsMap = new Map<number, any[]>();
    for (const m of existingMatches) {
      const pList: BracketParticipant[] = m.participants
        .sort((a, b) => (a.id < b.id ? -1 : 1))
        .map((mp) => ({ seed: 0, user: { id: mp.user.id, username: mp.user.username, name: mp.user.name, avatar: mp.user.avatar } }));
      const entry = {
        matchNumber: m.matchNumber,
        status: m.status,
        participants: pList,
      };
      const list = roundsMap.get(m.roundNumber) ?? [];
      list.push(entry);
      roundsMap.set(m.roundNumber, list);
    }

    const rounds = Array.from(roundsMap.entries())
      .sort((a, b) => a[0] - b[0])
      .map(([roundNumber, matches]) => ({ roundNumber, matches }));
    return NextResponse.json({ success: true, data: { rounds } });
  }

  // Otherwise, generate a bracket from registered participants
  const participants = await prisma.tournamentParticipant.findMany({
    where: { tournamentId: id },
    include: { user: { select: { id: true, username: true, name: true, avatar: true } } },
    orderBy: { registeredAt: "asc" },
  });

  const total = participants.length;
  if (total === 0) {
    return NextResponse.json({ success: true, data: { rounds: [] } });
  }

  const size = nextPowerOfTwo(total);
  const totalRounds = Math.max(1, Math.ceil(Math.log2(size)));
  const positions = generateSeedingPositions(size);

  // Build round 1 matches using seeded positions, including BYEs where needed
  const round1Matches: {
    matchNumber: number;
    participants: BracketParticipant[];
    status: string;
    autoWinnerSeed?: number;
  }[] = [];

  for (let i = 0; i < positions.length; i += 2) {
    const seedA = positions[i];
    const seedB = positions[i + 1];
    const a: BracketParticipant = seedA <= total ? { seed: seedA, user: participants[seedA - 1].user } : null;
    const b: BracketParticipant = seedB <= total ? { seed: seedB, user: participants[seedB - 1].user } : null;
    const match: any = { matchNumber: i / 2 + 1, status: "scheduled", participants: [a, b] };
    if ((a && !b) || (!a && b)) match.autoWinnerSeed = (a && !b ? (a as SeedParticipant).seed : (b as SeedParticipant).seed);
    round1Matches.push(match);
  }

  const rounds: { roundNumber: number; matches: any[] }[] = [];
  rounds.push({ roundNumber: 1, matches: round1Matches });

  // Helper: resolve known winner (BYE auto-advance) from previous round
  const knownWinners = new Map<string, SeedParticipant>();
  for (const m of round1Matches) {
    if (m.autoWinnerSeed) {
      const seed = m.autoWinnerSeed;
      const user = participants[seed - 1].user;
      knownWinners.set(`1-${m.matchNumber}`, { seed, user });
    }
  }

  // Build subsequent rounds with source references; resolve sources if winner is known via BYE
  let prevMatchCount = round1Matches.length;
  for (let r = 2; r <= totalRounds; r++) {
    const currMatchCount = Math.max(1, Math.floor(prevMatchCount / 2));
    const matches: any[] = [];
    for (let j = 1; j <= currMatchCount; j++) {
      const leftKey = `${r - 1}-${(j - 1) * 2 + 1}`;
      const rightKey = `${r - 1}-${(j - 1) * 2 + 2}`;

      const leftKnown = knownWinners.get(leftKey) ?? null;
      const rightKnown = knownWinners.get(rightKey) ?? null;

      const left: BracketParticipant = leftKnown ?? { type: "winner", fromRound: r - 1, fromMatch: (j - 1) * 2 + 1 };
      const right: BracketParticipant = rightKnown ?? { type: "winner", fromRound: r - 1, fromMatch: (j - 1) * 2 + 2 };

      matches.push({ matchNumber: j, status: "scheduled", participants: [left, right] });
    }
    rounds.push({ roundNumber: r, matches });
    prevMatchCount = currMatchCount;
  }

  return NextResponse.json({
    success: true,
    data: {
      totalParticipants: total,
      bracketSize: size,
      totalRounds,
      rounds,
    },
  });
}
