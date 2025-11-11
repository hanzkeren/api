export default function Home() {
  return (
    <main className="min-h-screen w-full flex items-center justify-center bg-black">
      <div className="max-w-xl text-center space-y-6">
        <h1 className="text-4xl font-bold">Gaming Platform</h1>
        <p className="text-zinc-400">Create tournaments, play matches, track leaderboards.</p>
        <div className="flex items-center justify-center gap-3">
          <a href="/login" className="rounded-md bg-zinc-50 text-zinc-900 px-4 py-2 text-sm font-medium hover:bg-zinc-200">Login</a>
          <a href="/dashboard" className="rounded-md border border-zinc-700 px-4 py-2 text-sm hover:bg-zinc-900">Dashboard</a>
        </div>
      </div>
    </main>
  );
}
