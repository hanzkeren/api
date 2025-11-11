import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

type L = {
  id: string;
  user: { id: string; username: string; avatar?: string | null };
  score: number;
  rank: number;
};

export function LeaderboardPreview({ data }: { data: L[] }) {
  return (
    <Card className="col-span-3 bg-zinc-900 border-zinc-700">
      <CardHeader>
        <CardTitle className="text-zinc-200">Top Players</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-2">
          {data.length === 0 && <p className="text-sm text-zinc-400">No leaderboard data yet.</p>}
          {data.map((row) => (
            <div key={row.id} className="flex items-center justify-between rounded-lg border border-zinc-700 px-4 py-2">
              <div className="flex items-center gap-3">
                <div className="h-8 w-8 rounded-full bg-zinc-800" />
                <div>
                  <p className="text-sm font-medium text-zinc-100">{row.user.username}</p>
                  <p className="text-xs text-zinc-400">Rank #{row.rank}</p>
                </div>
              </div>
              <div className="text-sm text-zinc-300">{row.score} pts</div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

