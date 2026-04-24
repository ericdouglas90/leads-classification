import { Router } from "express";
import { env } from "../config.js";
import { classifyLeadWithAI } from "../services/classifierService.js";
import { leadsStore } from "../services/leadsStore.js";
import { sendWhatsAppTextMessage } from "../services/whatsappService.js";

function parseIncomingWhatsApp(payload: any): Array<{ nome: string; telefone: string; mensagem: string; origem: string }> {
  const items: Array<{ nome: string; telefone: string; mensagem: string; origem: string }> = [];

  const entries = payload?.entry ?? [];
  for (const entry of entries) {
    const changes = entry?.changes ?? [];
    for (const change of changes) {
      const value = change?.value;
      const contacts = value?.contacts ?? [];
      const messages = value?.messages ?? [];

      for (const message of messages) {
        if (message?.type !== "text") {
          continue;
        }

        const contato = contacts.find((c: any) => c.wa_id === message.from) ?? contacts[0];
        items.push({
          nome: contato?.profile?.name ?? "Cliente WhatsApp",
          telefone: message.from ?? "",
          mensagem: message?.text?.body ?? "",
          origem: "whatsapp"
        });
      }
    }
  }

  return items;
}

export function whatsappRouter(onLeadChanged: () => void): Router {
  const router = Router();

  router.get("/", (req, res) => {
    const mode = req.query["hub.mode"];
    const token = req.query["hub.verify_token"];
    const challenge = req.query["hub.challenge"];

    if (mode === "subscribe" && token === env.whatsappVerifyToken) {
      res.status(200).send(challenge);
      return;
    }

    res.sendStatus(403);
  });

  router.post("/", async (req, res) => {
    const messages = parseIncomingWhatsApp(req.body);

    for (const item of messages) {
      const classification = await classifyLeadWithAI({
        nome: item.nome,
        telefone: item.telefone,
        email: "",
        mensagem: item.mensagem,
        origem: item.origem
      });

      await leadsStore.createOrUpdateFromMessage({
        nome: item.nome,
        telefone: item.telefone,
        email: "",
        mensagem: item.mensagem,
        origem: item.origem,
        status: "novo",
        classification
      });

      if (env.whatsappAutoReply) {
        await sendWhatsAppTextMessage(item.telefone, `Recebemos sua mensagem. Proximo passo sugerido: ${classification.nextAction}`);
      }
    }

    if (messages.length > 0) {
      onLeadChanged();
    }

    res.sendStatus(200);
  });

  return router;
}