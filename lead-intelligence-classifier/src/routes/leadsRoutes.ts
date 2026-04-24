import { Router } from "express";
import { z } from "zod";
import { classifyLeadWithAI } from "../services/classifierService.js";
import { leadsStore } from "../services/leadsStore.js";
import { LeadIntention, LeadStatus, LeadTemperature } from "../types.js";
import { leadInputSchema } from "../schemas.js";

const statusSchema = z.object({
  status: z.enum(["novo", "em_atendimento", "qualificado", "convertido", "perdido"])
});

export function leadsRouter(onLeadChanged: () => void): Router {
  const router = Router();

  router.post("/classify", async (req, res, next) => {
    try {
      const input = leadInputSchema.parse(req.body);
      const classification = await classifyLeadWithAI(input);

      const lead = await leadsStore.createOrUpdateFromMessage({
        ...input,
        classification
      });

      onLeadChanged();
      res.status(201).json({ data: lead });
    } catch (error) {
      next(error);
    }
  });

  router.get("/", (req, res) => {
    const params: { temperature?: LeadTemperature; intention?: LeadIntention; status?: LeadStatus } = {};
    if (req.query.temperature) params.temperature = String(req.query.temperature) as LeadTemperature;
    if (req.query.intention) params.intention = String(req.query.intention) as LeadIntention;
    if (req.query.status) params.status = String(req.query.status) as LeadStatus;

    const hasFilter = params.temperature || params.intention || params.status;
    const data = hasFilter ? leadsStore.filter(params) : leadsStore.list();

    res.json({ data });
  });

  router.patch("/:id/status", async (req, res, next) => {
    try {
      const { status } = statusSchema.parse(req.body);
      const updated = await leadsStore.updateStatus(req.params.id, status);

      if (!updated) {
        res.status(404).json({ error: { code: "LEAD_NOT_FOUND", message: "Lead nao encontrado" } });
        return;
      }

      onLeadChanged();
      res.json({ data: updated });
    } catch (error) {
      next(error);
    }
  });

  return router;
}