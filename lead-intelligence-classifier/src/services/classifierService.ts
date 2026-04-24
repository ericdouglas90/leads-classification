import OpenAI from "openai";
import { z } from "zod";
import { env } from "../config.js";
import { LeadClassification } from "../types.js";

const classificationSchema = z.object({
  interest: z.string().min(3).max(200),
  temperature: z.enum(["frio", "morno", "quente"]),
  intention: z.enum(["compra", "suporte", "cancelamento", "duvida"]),
  nextAction: z.string().min(5).max(220),
  summary: z.string().min(5).max(300)
});

const openaiClient = env.openAiApiKey ? new OpenAI({ apiKey: env.openAiApiKey }) : null;

function heuristicClassification(message: string): LeadClassification {
  const text = message.toLowerCase();

  let intention: LeadClassification["intention"] = "duvida";
  if (/(comprar|compra|orcamento|preco|assinar|contratar)/i.test(text)) {
    intention = "compra";
  } else if (/(erro|problema|suporte|nao funciona|ajuda)/i.test(text)) {
    intention = "suporte";
  } else if (/(cancelar|cancelamento|encerrar|rescindir)/i.test(text)) {
    intention = "cancelamento";
  }

  let temperature: LeadClassification["temperature"] = "frio";
  if (/(agora|urgente|hoje|imediato|fechar)/i.test(text) || intention === "compra") {
    temperature = "quente";
  } else if (/(talvez|avaliando|semana|mes)/i.test(text) || intention === "suporte") {
    temperature = "morno";
  }

  const interest = intention === "compra" ? "Interesse comercial em produto/servico" : "Interesse em suporte e esclarecimento";

  return {
    interest,
    temperature,
    intention,
    nextAction:
      intention === "compra"
        ? "Entrar em contato comercial em ate 15 minutos com proposta objetiva"
        : intention === "suporte"
          ? "Direcionar para time tecnico com prioridade e confirmar contexto"
          : intention === "cancelamento"
            ? "Acionar retencao com proposta e entender motivo principal"
            : "Responder duvida com informacoes claras e proximo passo",
    summary: message.slice(0, 280)
  };
}

export async function classifyLeadWithAI(input: {
  nome: string;
  telefone: string;
  email?: string;
  mensagem: string;
  origem: string;
}): Promise<LeadClassification> {
  if (!openaiClient) {
    return heuristicClassification(input.mensagem);
  }

  try {
    const response = await openaiClient.chat.completions.create({
      model: env.openAiModel,
      temperature: 0.2,
      response_format: { type: "json_object" },
      messages: [
        {
          role: "system",
          content:
            "Voce e um classificador de leads para CRM. Retorne JSON com chaves: interest, temperature(frio|morno|quente), intention(compra|suporte|cancelamento|duvida), nextAction, summary. Seja objetivo e acionavel."
        },
        {
          role: "user",
          content: JSON.stringify(input)
        }
      ]
    });

    const content = response.choices[0]?.message?.content ?? "{}";
    const parsed = classificationSchema.parse(JSON.parse(content));
    return parsed;
  } catch {
    return heuristicClassification(input.mensagem);
  }
}