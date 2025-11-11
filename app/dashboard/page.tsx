import { Suspense } from "react";
import { StatsCards } from "@/components/dashboard/stats-cards";
import { RecentTournaments } from "@/components/dashboard/recent-tournaments";
import { LeaderboardPreview } from "@/components/dashboard/leaderboard-preview";
import { DashboardSkeleton } from "@/components/dashboard/dashboard-skeleton";
import { AnimatedHeading } from "@/components/dashboard/animated-heading";

async function getDashboardData(baseUrl: string) {
  const [usersRes, tournamentsRes, matchesRes] = await Promise.all([
    fetch(`${baseUrl}/api/users?limit=1`, { cache: "no-store" }),
    fetch(`${baseUrl}/api/tournaments?status=active&limit=5`, { cache: "no-store" }),
    fetch(`${baseUrl}/api/matches?limit=1`, { cache: "no-store" }),
  ]);
  const [users, tournaments, matches] = await Promise.all([
    usersRes.json(),
    tournamentsRes.json(),
    matchesRes.json(),
  ]);
  return {
    stats: {
      totalUsers: users?.pagination?.total ?? 0,
      activeTournaments: tournaments?.pagination?.total ?? 0,
      totalMatches: matches?.pagination?.total ?? 0,
      platformGrowth: 28,
    },
    recentTournaments: tournaments?.data ?? [],
    leaderboard: [],
  };
}

export default async function DashboardPage() {
  const baseUrl = process.env.APP_URL ?? "";
  const data = await getDashboardData(baseUrl);

  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <div className="flex items-center justify-between space-y-2">
        <AnimatedHeading>Dashboard</AnimatedHeading>
      </div>

      <Suspense fallback={<DashboardSkeleton />}>
        <StatsCards stats={data.stats} />
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
          <RecentTournaments tournaments={data.recentTournaments} />
          <LeaderboardPreview data={data.leaderboard} />
        </div>
      </Suspense>
    </div>
  );
}
