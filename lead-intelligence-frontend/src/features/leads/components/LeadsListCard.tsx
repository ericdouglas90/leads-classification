import { LeadRecord } from "../types";
import { formatDate } from "../utils/ui";
import { LeadChip } from "./LeadChip";
import { SectionCard } from "./SectionCard";

interface LeadsListCardProps {
  leads: LeadRecord[];
  loading: boolean;
  selectedLeadId: string | null;
  onSelectLead: (id: string) => void;
}

export function LeadsListCard({ leads, loading, selectedLeadId, onSelectLead }: LeadsListCardProps) {
  return (
    <SectionCard>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="font-headline text-xl font-bold">Leads ({leads.length})</h2>
        <span className="text-xs uppercase tracking-[0.18em] text-slate-400">Clique em um lead para detalhes</span>
      </div>

      <div className="mt-4 max-h-[360px] space-y-3 overflow-auto pr-1">
        {loading ? <p className="text-sm text-slate-400">Carregando leads...</p> : null}
        {!loading && leads.length === 0 ? <p className="text-sm text-slate-400">Nenhum lead encontrado com os filtros atuais.</p> : null}

        {leads.map((lead) => (
          <button
            key={lead.id}
            type="button"
            onClick={() => onSelectLead(lead.id)}
            className={`w-full rounded-2xl border p-4 text-left transition ${
              selectedLeadId === lead.id
                ? "border-teal-400/70 bg-teal-500/10 shadow-[0_0_0_1px_rgba(45,212,191,0.35)]"
                : "border-slate-700/70 bg-slate-900/50 hover:border-slate-500"
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h3 className="font-semibold text-slate-100">{lead.nome}</h3>
              <div className="flex flex-wrap gap-2">
                <LeadChip kind="temperature" value={lead.classification.temperature} />
                <LeadChip kind="intention" value={lead.classification.intention} />
                <LeadChip kind="status" value={lead.status} />
              </div>
            </div>
            <p className="mt-2 text-sm text-slate-300">{lead.classification.summary}</p>
            <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-xs text-slate-400">
              <span>{lead.telefone}</span>
              <span>Origem: {lead.origem}</span>
              <span>{formatDate(lead.updatedAt)}</span>
            </div>
          </button>
        ))}
      </div>
    </SectionCard>
  );
}