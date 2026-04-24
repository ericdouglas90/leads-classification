import { randomUUID } from "node:crypto";
import { promises as fs } from "node:fs";
import path from "node:path";
import { DashboardKpis, LeadClassification, LeadIntention, LeadRecord, LeadStatus, LeadTemperature } from "../types.js";

const DATA_FILE = path.resolve(process.cwd(), "data", "leads.json");

function nowIso(): string {
  return new Date().toISOString();
}

function sanitizePhone(value: string): string {
  return value.replace(/[^\d+]/g, "").trim();
}

function emptyKpis(): DashboardKpis {
  return {
    totalLeads: 0,
    byTemperature: { frio: 0, morno: 0, quente: 0 },
    byIntention: { compra: 0, suporte: 0, cancelamento: 0, duvida: 0 },
    byStatus: { novo: 0, em_atendimento: 0, qualificado: 0, convertido: 0, perdido: 0 }
  };
}

class LeadsStore {
  private leads: LeadRecord[] = [];

  async init(): Promise<void> {
    const dir = path.dirname(DATA_FILE);
    await fs.mkdir(dir, { recursive: true });

    try {
      const raw = await fs.readFile(DATA_FILE, "utf-8");
      this.leads = JSON.parse(raw) as LeadRecord[];
    } catch {
      this.leads = [];
      await this.save();
    }
  }

  private async save(): Promise<void> {
    await fs.writeFile(DATA_FILE, JSON.stringify(this.leads, null, 2), "utf-8");
  }

  list(): LeadRecord[] {
    return [...this.leads].sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
  }

  getById(id: string): LeadRecord | undefined {
    return this.leads.find((lead) => lead.id === id);
  }

  async updateStatus(id: string, status: LeadStatus): Promise<LeadRecord | null> {
    const lead = this.getById(id);
    if (!lead) {
      return null;
    }

    lead.status = status;
    lead.updatedAt = nowIso();
    await this.save();
    return lead;
  }

  private findOpenLeadByPhone(phone: string): LeadRecord | undefined {
    return this.list().find((lead) => lead.telefone === phone && lead.status !== "convertido" && lead.status !== "perdido");
  }

  async createOrUpdateFromMessage(input: {
    nome: string;
    telefone: string;
    email?: string;
    mensagem: string;
    origem: string;
    status?: LeadStatus;
    classification: LeadClassification;
  }): Promise<LeadRecord> {
    const telefone = sanitizePhone(input.telefone);
    const existing = this.findOpenLeadByPhone(telefone);
    const timestamp = nowIso();

    if (existing) {
      existing.nome = input.nome || existing.nome;
      existing.email = input.email ?? existing.email;
      existing.mensagem = input.mensagem;
      existing.origem = input.origem;
      existing.classification = input.classification;
      existing.updatedAt = timestamp;
      existing.conversation.push({ sender: "cliente", message: input.mensagem, timestamp });
      await this.save();
      return existing;
    }

    const created: LeadRecord = {
      id: randomUUID(),
      nome: input.nome,
      telefone,
      email: input.email ?? "",
      mensagem: input.mensagem,
      origem: input.origem,
      status: input.status ?? "novo",
      classification: input.classification,
      conversation: [{ sender: "cliente", message: input.mensagem, timestamp }],
      createdAt: timestamp,
      updatedAt: timestamp
    };

    this.leads.push(created);
    await this.save();
    return created;
  }

  getKpis(): DashboardKpis {
    const kpis = emptyKpis();

    for (const lead of this.leads) {
      kpis.totalLeads += 1;
      kpis.byTemperature[lead.classification.temperature] += 1;
      kpis.byIntention[lead.classification.intention] += 1;
      kpis.byStatus[lead.status] += 1;
    }

    return kpis;
  }

  filter(params: { temperature?: LeadTemperature; intention?: LeadIntention; status?: LeadStatus }): LeadRecord[] {
    return this.list().filter((lead) => {
      if (params.temperature && lead.classification.temperature !== params.temperature) {
        return false;
      }
      if (params.intention && lead.classification.intention !== params.intention) {
        return false;
      }
      if (params.status && lead.status !== params.status) {
        return false;
      }
      return true;
    });
  }
}

export const leadsStore = new LeadsStore();