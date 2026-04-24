import { FormEvent } from "react";
import { LeadFormState, LeadStatus } from "../types";
import { SectionCard } from "./SectionCard";

interface LeadFormCardProps {
  form: LeadFormState;
  submitting: boolean;
  onFieldChange: <K extends keyof LeadFormState>(field: K, value: LeadFormState[K]) => void;
  onSubmit: () => Promise<void>;
}

export function LeadFormCard({ form, submitting, onFieldChange, onSubmit }: LeadFormCardProps) {
  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    await onSubmit();
  }

  return (
    <SectionCard>
      <h2 className="font-headline text-xl font-bold text-white">Classificar Novo Lead</h2>
      <p className="mt-1 text-sm text-slate-400">Envia para o backend classificar interesse, temperatura, intencao e proxima acao.</p>

      <form className="mt-4 space-y-3" onSubmit={handleSubmit}>
        <div>
          <label className="label-base">Nome</label>
          <input className="input-base mt-1.5" value={form.nome} onChange={(e) => onFieldChange("nome", e.target.value)} required />
        </div>

        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          <div>
            <label className="label-base">Telefone</label>
            <input className="input-base mt-1.5" value={form.telefone} onChange={(e) => onFieldChange("telefone", e.target.value)} required />
          </div>

          <div>
            <label className="label-base">Email</label>
            <input className="input-base mt-1.5" type="email" value={form.email} onChange={(e) => onFieldChange("email", e.target.value)} />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          <div>
            <label className="label-base">Origem</label>
            <select className="input-base mt-1.5" value={form.origem} onChange={(e) => onFieldChange("origem", e.target.value)}>
              <option value="site">site</option>
              <option value="whatsapp">whatsapp</option>
              <option value="instagram">instagram</option>
              <option value="indicacao">indicacao</option>
            </select>
          </div>

          <div>
            <label className="label-base">Status Inicial</label>
            <select className="input-base mt-1.5" value={form.status} onChange={(e) => onFieldChange("status", e.target.value as LeadStatus)}>
              <option value="novo">novo</option>
              <option value="em_atendimento">em_atendimento</option>
              <option value="qualificado">qualificado</option>
              <option value="convertido">convertido</option>
              <option value="perdido">perdido</option>
            </select>
          </div>
        </div>

        <div>
          <label className="label-base">Mensagem</label>
          <textarea className="input-base mt-1.5 min-h-28" value={form.mensagem} onChange={(e) => onFieldChange("mensagem", e.target.value)} required />
        </div>

        <button className="btn-primary w-full" type="submit" disabled={submitting}>
          {submitting ? "Classificando..." : "Classificar Lead"}
        </button>
      </form>
    </SectionCard>
  );
}
