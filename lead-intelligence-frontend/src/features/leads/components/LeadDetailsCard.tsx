import { LeadRecord, LeadStatus } from "../types";
import { formatDate } from "../utils/ui";
import { LeadChip } from "./LeadChip";
import { SectionCard } from "./SectionCard";

interface LeadDetailsCardProps {
  lead: LeadRecord | null;
  statusDraft: LeadStatus;
  onStatusDraftChange: (status: LeadStatus) => void;
  updatingStatus: boolean;
  onUpdateStatus: () => Promise<void>;
}

export function LeadDetailsCard({ lead, statusDraft, onStatusDraftChange, updatingStatus, onUpdateStatus }: LeadDetailsCardProps) {
  return (
    <SectionCard>
      <h2 className="font-headline text-xl font-bold">Detalhes do Lead</h2>

      {!lead ? (
        <p className="mt-3 text-sm text-slate-400">Selecione um lead para visualizar os dados completos.</p>
      ) : (
        <div className="mt-4 space-y-5">
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
            <div className="rounded-xl border border-slate-700/80 bg-slate-950/50 p-4">
              <p className="text-xs uppercase tracking-[0.16em] text-slate-400">Cliente</p>
              <p className="mt-2 text-lg font-semibold text-white">{lead.nome}</p>
              <p className="mt-1 text-sm text-slate-300">{lead.telefone}</p>
              <p className="mt-1 text-sm text-slate-400">{lead.email || "sem email"}</p>
            </div>

            <div className="rounded-xl border border-slate-700/80 bg-slate-950/50 p-4">
              <p className="text-xs uppercase tracking-[0.16em] text-slate-400">Classificacao</p>
              <div className="mt-2 flex flex-wrap gap-2">
                <LeadChip kind="temperature" value={lead.classification.temperature} />
                <LeadChip kind="intention" value={lead.classification.intention} />
                <LeadChip kind="status" value={lead.status} />
              </div>
              <p className="mt-3 text-sm text-slate-300">Interesse: {lead.classification.interest}</p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
            <div className="rounded-xl border border-slate-700/80 bg-slate-950/50 p-4">
              <p className="text-xs uppercase tracking-[0.16em] text-slate-400">Proxima Acao Sugerida</p>
              <p className="mt-2 text-sm text-slate-200">{lead.classification.nextAction}</p>
            </div>

            <div className="rounded-xl border border-slate-700/80 bg-slate-950/50 p-4">
              <p className="text-xs uppercase tracking-[0.16em] text-slate-400">Resumo da Conversa</p>
              <p className="mt-2 text-sm text-slate-200">{lead.classification.summary}</p>
            </div>
          </div>

          <div className="rounded-xl border border-slate-700/80 bg-slate-950/50 p-4">
            <p className="text-xs uppercase tracking-[0.16em] text-slate-400">Atualizar Status</p>
            <div className="mt-3 flex flex-col gap-3 md:flex-row">
              <select className="input-base md:max-w-[240px]" value={statusDraft} onChange={(e) => onStatusDraftChange(e.target.value as LeadStatus)}>
                <option value="novo">novo</option>
                <option value="em_atendimento">em_atendimento</option>
                <option value="qualificado">qualificado</option>
                <option value="convertido">convertido</option>
                <option value="perdido">perdido</option>
              </select>
              <button className="btn-primary md:w-[220px]" type="button" onClick={() => void onUpdateStatus()} disabled={updatingStatus}>
                {updatingStatus ? "Atualizando..." : "Salvar novo status"}
              </button>
            </div>
          </div>

          <div className="rounded-xl border border-slate-700/80 bg-slate-950/50 p-4">
            <p className="text-xs uppercase tracking-[0.16em] text-slate-400">Historico da Conversa</p>
            <div className="mt-3 space-y-2">
              {lead.conversation.length === 0 ? <p className="text-sm text-slate-400">Sem mensagens registradas.</p> : null}
              {lead.conversation.map((message, index) => (
                <div key={`${message.timestamp}-${index}`} className="rounded-lg border border-slate-700/60 bg-slate-900/80 p-3">
                  <div className="flex items-center justify-between gap-3">
                    <span className="chip chip-default">{message.sender}</span>
                    <span className="text-xs text-slate-400">{formatDate(message.timestamp)}</span>
                  </div>
                  <p className="mt-2 text-sm text-slate-200">{message.message}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </SectionCard>
  );
}