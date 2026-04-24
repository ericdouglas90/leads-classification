import { z } from "zod";

export const leadInputSchema = z.object({
  nome: z.string().min(2).max(120),
  telefone: z.string().min(8).max(30),
  email: z.string().email().optional().or(z.literal("")),
  mensagem: z.string().min(2).max(5000),
  origem: z.string().min(2).max(80).default("site"),
  status: z.enum(["novo", "em_atendimento", "qualificado", "convertido", "perdido"]).default("novo")
});

export type LeadInput = z.infer<typeof leadInputSchema>;