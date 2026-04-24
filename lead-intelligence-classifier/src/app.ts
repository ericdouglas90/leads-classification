import cors from "cors";
import express, { NextFunction, Request, Response } from "express";
import helmet from "helmet";
import path from "node:path";
import { Server as SocketIOServer } from "socket.io";
import { env } from "./config.js";
import { dashboardRouter } from "./routes/dashboardRoutes.js";
import { leadsRouter } from "./routes/leadsRoutes.js";
import { whatsappRouter } from "./routes/whatsappRoutes.js";
import { leadsStore } from "./services/leadsStore.js";

export function createApp(io: SocketIOServer) {
  const app = express();

  app.use(helmet());
  app.use(cors({ origin: env.corsOrigin }));
  app.use(express.json({ limit: "1mb" }));

  const emitChanges = () => {
    io.emit("lead:update", { data: leadsStore.list() });
    io.emit("dashboard:update", { data: leadsStore.getKpis() });
  };

  app.get("/api/health", (_req, res) => {
    res.json({ status: "ok" });
  });

  app.use("/api/leads", leadsRouter(emitChanges));
  app.use("/api/dashboard", dashboardRouter);
  app.use("/webhooks/whatsapp", whatsappRouter(emitChanges));

  const publicDir = path.resolve(process.cwd(), "public");
  app.use(express.static(publicDir));

  app.get("*", (_req, res) => {
    res.sendFile(path.join(publicDir, "index.html"));
  });

  app.use((error: unknown, _req: Request, res: Response, _next: NextFunction) => {
    if (error && typeof error === "object" && "issues" in error) {
      res.status(400).json({ error: { code: "VALIDATION_ERROR", message: "Dados invalidos", details: error } });
      return;
    }

    res.status(500).json({ error: { code: "INTERNAL_ERROR", message: "Erro interno do servidor" } });
  });

  return app;
}