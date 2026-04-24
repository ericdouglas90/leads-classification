import { fetchJson } from "../../../shared/lib/http/fetchJson";
import { ApiResponse, DashboardKpis, LeadRecord, LeadStatus } from "../types";

export const apiBaseUrl = import.meta.env.VITE_API_BASE_URL ?? "http://localhost:3333";

export async function getLeads(): Promise<LeadRecord[]> {
  const response = await fetchJson<ApiResponse<LeadRecord[]>>(`${apiBaseUrl}/api/leads`);
  return response.data;
}

export async function getDashboard(): Promise<DashboardKpis> {
  const response = await fetchJson<ApiResponse<DashboardKpis>>(`${apiBaseUrl}/api/dashboard`);
  return response.data;
}

export async function classifyLead(payload: {
  nome: string;
  telefone: string;
  email: string;
  mensagem: string;
  origem: string;
  status: LeadStatus;
}): Promise<LeadRecord> {
  const response = await fetchJson<ApiResponse<LeadRecord>>(`${apiBaseUrl}/api/leads/classify`, {
    method: "POST",
    body: JSON.stringify(payload)
  });

  return response.data;
}

export async function patchLeadStatus(leadId: string, status: LeadStatus): Promise<LeadRecord> {
  const response = await fetchJson<ApiResponse<LeadRecord>>(`${apiBaseUrl}/api/leads/${leadId}/status`, {
    method: "PATCH",
    body: JSON.stringify({ status })
  });

  return response.data;
}