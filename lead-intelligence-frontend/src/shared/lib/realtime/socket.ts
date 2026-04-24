import { io, Socket } from "socket.io-client";

export function createRealtimeSocket(url: string): Socket {
  return io(url, {
    transports: ["websocket", "polling"]
  });
}