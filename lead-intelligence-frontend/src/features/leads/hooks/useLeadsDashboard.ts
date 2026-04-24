import { useEffect, useMemo, useState } from "react";
import { Socket } from "socket.io-client";
import { apiBaseUrl, classifyLead, getDashboard, getLeads, patchLeadStatus } from "../services/leadsApi";
import { DashboardKpis, LeadFormState, LeadIntention, LeadRecord, LeadStatus, LeadTemperature, initialKpis } from "../types";
import { createRealtimeSocket } from "../../../shared/lib/realtime/socket";

const socketUrl = import.meta.env.VITE_SOCKET_URL ?? apiBaseUrl;

export function useLeadsDashboard() {
  const [leads, setLeads] = useState<LeadRecord[]>([]);
  const [kpis, setKpis] = useState<DashboardKpis>(initialKpis);
  const [selectedLeadId, setSelectedLeadId] = useState<string | null>(null);
  const [statusDraft, setStatusDraft] = useState<LeadStatus>("novo");
  const [search, setSearch] = useState("");
  const [temperatureFilter, setTemperatureFilter] = useState<"all" | LeadTemperature>("all");
  const [intentionFilter, setIntentionFilter] = useState<"all" | LeadIntention>("all");
  const [statusFilter, setStatusFilter] = useState<"all" | LeadStatus>("all");
  const [connected, setConnected] = useState(false);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [updatingStatus, setUpdatingStatus] = useState(false);
  const [notice, setNotice] = useState("");
  const [errorState, setErrorState] = useState("");

  const [form, setForm] = useState<LeadFormState>({
    nome: "",
    telefone: "",
    email: "",
    mensagem: "",
    origem: "site",
    status: "novo"
  });

  const filteredLeads = useMemo(() => {
    const term = search.trim().toLowerCase();

    return leads.filter((lead) => {
      if (temperatureFilter !== "all" && lead.classification.temperature !== temperatureFilter) return false;
      if (intentionFilter !== "all" && lead.classification.intention !== intentionFilter) return false;
      if (statusFilter !== "all" && lead.status !== statusFilter) return false;

      if (!term) return true;

      const bag = [
        lead.nome,
        lead.telefone,
        lead.email,
        lead.mensagem,
        lead.classification.summary,
        lead.classification.interest,
        lead.classification.nextAction,
        lead.classification.intention,
        lead.origem,
        lead.status
      ]
        .join(" ")
        .toLowerCase();

      return bag.includes(term);
    });
  }, [leads, search, temperatureFilter, intentionFilter, statusFilter]);

  const selectedLead = useMemo(
    () => filteredLeads.find((lead) => lead.id === selectedLeadId) ?? leads.find((lead) => lead.id === selectedLeadId) ?? null,
    [filteredLeads, leads, selectedLeadId]
  );

  useEffect(() => {
    if (selectedLead) {
      setStatusDraft(selectedLead.status);
      return;
    }

    if (filteredLeads[0]) {
      setSelectedLeadId(filteredLeads[0].id);
    }
  }, [selectedLead, filteredLeads]);

  useEffect(() => {
    let socket: Socket | null = null;

    async function bootstrap() {
      try {
        setLoading(true);
        setErrorState("");

        const [leadData, kpiData] = await Promise.all([getLeads(), getDashboard()]);
        setLeads(leadData);
        setKpis(kpiData);

        if (leadData[0]) {
          setSelectedLeadId((prev) => prev ?? leadData[0].id);
        }
      } catch {
        setErrorState("Falha ao carregar dados iniciais do backend.");
      } finally {
        setLoading(false);
      }

      socket = createRealtimeSocket(socketUrl);
      socket.on("connect", () => setConnected(true));
      socket.on("disconnect", () => setConnected(false));

      socket.on("lead:update", (payload: { data: LeadRecord[] }) => {
        setLeads(payload.data ?? []);
      });

      socket.on("dashboard:update", (payload: { data: DashboardKpis }) => {
        setKpis(payload.data ?? initialKpis);
      });
    }

    void bootstrap();

    return () => {
      socket?.disconnect();
    };
  }, []);

  function updateFormField<K extends keyof LeadFormState>(field: K, value: LeadFormState[K]) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  function clearFilters() {
    setSearch("");
    setTemperatureFilter("all");
    setIntentionFilter("all");
    setStatusFilter("all");
  }

  async function submitLead() {
    try {
      setSubmitting(true);
      setNotice("");
      setErrorState("");

      const createdLead = await classifyLead(form);
      setSelectedLeadId(createdLead.id);
      setForm((prev) => ({ ...prev, nome: "", telefone: "", email: "", mensagem: "" }));
      setNotice("Lead classificado com sucesso.");
    } catch {
      setErrorState("Nao foi possivel classificar o lead. Verifique os dados enviados.");
    } finally {
      setSubmitting(false);
    }
  }

  async function updateSelectedLeadStatus() {
    if (!selectedLead) return;

    try {
      setUpdatingStatus(true);
      setNotice("");
      setErrorState("");

      await patchLeadStatus(selectedLead.id, statusDraft);
      setNotice("Status atualizado com sucesso.");
    } catch {
      setErrorState("Falha ao atualizar status do lead.");
    } finally {
      setUpdatingStatus(false);
    }
  }

  return {
    connected,
    loading,
    submitting,
    updatingStatus,
    notice,
    errorState,
    kpis,
    form,
    search,
    temperatureFilter,
    intentionFilter,
    statusFilter,
    statusDraft,
    filteredLeads,
    selectedLeadId,
    selectedLead,
    setSearch,
    setTemperatureFilter,
    setIntentionFilter,
    setStatusFilter,
    setStatusDraft,
    updateFormField,
    clearFilters,
    selectLead: setSelectedLeadId,
    submitLead,
    updateSelectedLeadStatus
  };
}
