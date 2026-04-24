export type LeadTemperature = "frio" | "morno" | "quente";
export type LeadIntention = "compra" | "suporte" | "cancelamento" | "duvida";
export type LeadStatus = "novo" | "em_atendimento" | "qualificado" | "convertido" | "perdido";

export interface LeadClassification {
  interest: string;
  temperature: LeadTemperature;
  intention: LeadIntention;
  nextAction: string;
  summary: string;
}

export interface LeadConversationMessage {
  sender: "cliente" | "agente" | "sistema";
  message: string;
  timestamp: string;
}

export interface LeadRecord {
  id: string;
  nome: string;
  telefone: string;
  email: string;
  mensagem: string;
  origem: string;
  status: LeadStatus;
  classification: LeadClassification;
  conversation: LeadConversationMessage[];
  createdAt: string;
  updatedAt: string;
}

export interface DashboardKpis {
  totalLeads: number;
  byTemperature: Record<LeadTemperature, number>;
  byIntention: Record<LeadIntention, number>;
  byStatus: Record<LeadStatus, number>;
}