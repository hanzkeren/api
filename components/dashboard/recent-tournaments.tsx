import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

type T = {
  id: string;
  name: string;
  gameType: string;
  status: string;
  startDate: string | Date;
  _count?: { participants: number };
};

export function RecentTournaments({ tournaments }: { tournaments: T[] }) {
  return (
    <Card className="col-span-4 bg-zinc-900 border-zinc-700">
      <CardHeader>
        <CardTitle className="text-zinc-200">Recent Tournaments</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {tournaments.length === 0 && <p className="text-sm text-zinc-400">No tournaments found.</p>}
          {tournaments.map((t) => (
            <div key={t.id} className="flex items-center justify-between rounded-lg border border-zinc-700 px-4 py-3">
              <div>
                <p className="text-sm font-medium text-zinc-100">{t.name}</p>
                <p className="text-xs text-zinc-400">{t.gameType} • {new Date(t.startDate).toLocaleDateString()}</p>
              </div>
              <div className="text-xs text-zinc-300">
                {t._count?.participants ?? 0} players • {t.status}
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

