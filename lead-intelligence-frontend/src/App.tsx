import { DashboardHeader } from "./features/leads/components/DashboardHeader";
import { KpiGrid } from "./features/leads/components/KpiGrid";
import { NoticeStack } from "./features/leads/components/NoticeStack";
import { LeadFormCard } from "./features/leads/components/LeadFormCard";
import { LeadFiltersCard } from "./features/leads/components/LeadFiltersCard";
import { LeadsListCard } from "./features/leads/components/LeadsListCard";
import { LeadDetailsCard } from "./features/leads/components/LeadDetailsCard";
import { useLeadsDashboard } from "./features/leads/hooks/useLeadsDashboard";

export default function App() {
  const {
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
    selectLead,
    submitLead,
    updateSelectedLeadStatus,
  } = useLeadsDashboard();

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-[1400px] flex-col gap-6 px-4 py-6 md:px-8">
      <DashboardHeader connected={connected} />
      <KpiGrid kpis={kpis} />
      <NoticeStack notice={notice} errorState={errorState} />

      <section className="grid grid-cols-1 gap-5 xl:grid-cols-[420px,1fr]">
        <aside className="space-y-5">
          <LeadFormCard
            form={form}
            submitting={submitting}
            onFieldChange={updateFormField}
            onSubmit={submitLead}
          />
          <LeadFiltersCard
            search={search}
            temperatureFilter={temperatureFilter}
            intentionFilter={intentionFilter}
            statusFilter={statusFilter}
            setSearch={setSearch}
            setTemperatureFilter={setTemperatureFilter}
            setIntentionFilter={setIntentionFilter}
            setStatusFilter={setStatusFilter}
            onClear={clearFilters}
          />
        </aside>

        <section className="space-y-5">
          <LeadsListCard
            leads={filteredLeads}
            loading={loading}
            selectedLeadId={selectedLeadId}
            onSelectLead={selectLead}
          />
          <LeadDetailsCard
            lead={selectedLead}
            statusDraft={statusDraft}
            onStatusDraftChange={setStatusDraft}
            updatingStatus={updatingStatus}
            onUpdateStatus={updateSelectedLeadStatus}
          />
        </section>
      </section>
    </main>
  );
}
