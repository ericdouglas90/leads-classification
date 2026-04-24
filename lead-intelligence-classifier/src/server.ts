import http from "node:http";
import { Server as SocketIOServer } from "socket.io";
import { createApp } from "./app.js";
import { env } from "./config.js";
import { leadsStore } from "./services/leadsStore.js";

async function bootstrap() {
  await leadsStore.init();

  const server = http.createServer();
  const io = new SocketIOServer(server, {
    cors: { origin: env.corsOrigin }
  });

  const app = createApp(io);
  server.removeAllListeners("request");
  server.on("request", app);

  io.on("connection", (socket) => {
    socket.emit("lead:update", { data: leadsStore.list() });
    socket.emit("dashboard:update", { data: leadsStore.getKpis() });
  });

  server.listen(env.port, () => {
    // eslint-disable-next-line no-console
    console.log(`Servidor iniciado em http://localhost:${env.port}`);
  });
}

bootstrap().catch((error) => {
  // eslint-disable-next-line no-console
  console.error("Falha ao iniciar servidor", error);
  process.exit(1);
});