import { NextRequest } from "next/server";
import { sseSubscribe } from "@/lib/realtime";

export const dynamic = "force-dynamic";

export async function GET(_req: NextRequest) {
  const stream = sseSubscribe("tournaments");
  return new Response(stream, {
    headers: {
      "Content-Type": "text/event-stream",
      "Cache-Control": "no-cache, no-transform",
      Connection: "keep-alive",
    },
  });
}

