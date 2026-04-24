import { Router } from "express";
import { leadsStore } from "../services/leadsStore.js";

export const dashboardRouter = Router();

dashboardRouter.get("/", (_req, res) => {
  const kpis = leadsStore.getKpis();
  res.json({ data: kpis });
});