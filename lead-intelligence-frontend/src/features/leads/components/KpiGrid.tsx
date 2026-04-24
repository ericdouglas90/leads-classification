import { DashboardKpis } from "../types";

interface KpiGridProps {
  kpis: DashboardKpis;
}

export function KpiGrid({ kpis }: KpiGridProps) {
  return (
    <section className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-6">
      <article className="glass-card p-4">
        <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Total Leads</p>
        <p className="mt-2 font-headline text-3xl font-bold">{kpis.totalLeads}</p>
      </article>
      <article className="glass-card p-4">
        <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Quentes</p>
        <p className="mt-2 font-headline text-3xl font-bold text-red-300">{kpis.byTemperature.quente}</p>
      </article>
      <article className="glass-card p-4">
        <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Mornos</p>
        <p className="mt-2 font-headline text-3xl font-bold text-amber-300">{kpis.byTemperature.morno}</p>
      </article>
      <article className="glass-card p-4">
        <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Frios</p>
        <p className="mt-2 font-headline text-3xl font-bold text-sky-300">{kpis.byTemperature.frio}</p>
      </article>
      <article className="glass-card p-4">
        <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Compra</p>
        <p className="mt-2 font-headline text-3xl font-bold text-emerald-300">{kpis.byIntention.compra}</p>
      </article>
      <article className="glass-card p-4">
        <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Suporte</p>
        <p className="mt-2 font-headline text-3xl font-bold text-violet-300">{kpis.byIntention.suporte}</p>
      </article>
    </section>
  );
}