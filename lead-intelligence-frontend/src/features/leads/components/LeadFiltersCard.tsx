import { LeadIntention, LeadStatus, LeadTemperature } from "../types";
import { SectionCard } from "./SectionCard";

interface LeadFiltersCardProps {
  search: string;
  temperatureFilter: "all" | LeadTemperature;
  intentionFilter: "all" | LeadIntention;
  statusFilter: "all" | LeadStatus;
  setSearch: (value: string) => void;
  setTemperatureFilter: (value: "all" | LeadTemperature) => void;
  setIntentionFilter: (value: "all" | LeadIntention) => void;
  setStatusFilter: (value: "all" | LeadStatus) => void;
  onClear: () => void;
}

export function LeadFiltersCard({
  search,
  temperatureFilter,
  intentionFilter,
  statusFilter,
  setSearch,
  setTemperatureFilter,
  setIntentionFilter,
  setStatusFilter,
  onClear
}: LeadFiltersCardProps) {
  return (
    <SectionCard>
      <h3 className="font-headline text-lg font-semibold">Filtros</h3>
      <div className="mt-3 space-y-3">
        <input className="input-base" placeholder="Buscar por nome, telefone, resumo, status..." value={search} onChange={(e) => setSearch(e.target.value)} />

        <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
          <select className="input-base" value={temperatureFilter} onChange={(e) => setTemperatureFilter(e.target.value as "all" | LeadTemperature)}>
            <option value="all">Temperatura: todas</option>
            <option value="quente">quente</option>
            <option value="morno">morno</option>
            <option value="frio">frio</option>
          </select>

          <select className="input-base" value={intentionFilter} onChange={(e) => setIntentionFilter(e.target.value as "all" | LeadIntention)}>
            <option value="all">Intencao: todas</option>
            <option value="compra">compra</option>
            <option value="suporte">suporte</option>
            <option value="cancelamento">cancelamento</option>
            <option value="duvida">duvida</option>
          </select>

          <select className="input-base" value={statusFilter} onChange={(e) => setStatusFilter(e.target.value as "all" | LeadStatus)}>
            <option value="all">Status: todos</option>
            <option value="novo">novo</option>
            <option value="em_atendimento">em_atendimento</option>
            <option value="qualificado">qualificado</option>
            <option value="convertido">convertido</option>
            <option value="perdido">perdido</option>
          </select>
        </div>

        <button type="button" className="btn-secondary w-full" onClick={onClear}>
          Limpar filtros
        </button>
      </div>
    </SectionCard>
  );
}