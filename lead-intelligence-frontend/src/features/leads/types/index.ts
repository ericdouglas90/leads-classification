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

export interface ApiResponse<T> {
  data: T;
}

export interface LeadFormState {
  nome: string;
  telefone: string;
  email: string;
  mensagem: string;
  origem: string;
  status: LeadStatus;
}

export const initialKpis: DashboardKpis = {
  totalLeads: 0,
  byTemperature: { frio: 0, morno: 0, quente: 0 },
  byIntention: { compra: 0, suporte: 0, cancelamento: 0, duvida: 0 },
  byStatus: { novo: 0, em_atendimento: 0, qualificado: 0, convertido: 0, perdido: 0 }
};
