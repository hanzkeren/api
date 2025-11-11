import { EventEmitter } from "events";

type Channel = "tournaments" | "leaderboard";

const emitter = new EventEmitter();
emitter.setMaxListeners(100);

export function ssePublish(channel: Channel, data: any) {
  emitter.emit(channel, JSON.stringify(data));
}

export function sseSubscribe(channel: Channel) {
  const stream = new ReadableStream({
    start(controller) {
      const onMessage = (message: string) => {
        controller.enqueue(`data: ${message}\n\n`);
      };
      emitter.on(channel, onMessage);
      // Send a ping to keep the connection alive
      const ping = setInterval(() => {
        try {
          controller.enqueue(`: ping\n\n`);
        } catch {}
      }, 15000);
      return () => {
        clearInterval(ping);
        emitter.off(channel, onMessage);
      };
    },
  });
  return stream;
}

