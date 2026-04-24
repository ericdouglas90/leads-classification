interface DashboardHeaderProps {
  connected: boolean;
}

export function DashboardHeader({ connected }: DashboardHeaderProps) {
  return (
    <section className="glass-card overflow-hidden border-teal-400/20">
      <div className="flex flex-col gap-6 bg-gradient-to-r from-slate-900/80 via-slate-900/70 to-teal-950/40 p-6 md:p-8 lg:flex-row lg:items-end lg:justify-between">
        <div className="space-y-3">
          <p className="font-mono text-xs uppercase tracking-[0.28em] text-teal-300/90">Lead Ops Cockpit</p>
          <h1 className="font-headline text-3xl font-extrabold leading-tight text-white md:text-4xl">Frontend React Integrado ao Backend de Leads</h1>
          <p className="max-w-3xl text-sm text-slate-300 md:text-base">
            Painel em tempo real com classificacao inteligente, filtros operacionais e controle de status para leads de compra, suporte, cancelamento e duvida.
          </p>
        </div>

        <div className={`chip ${connected ? "border-emerald-400/30 bg-emerald-500/15 text-emerald-200" : "border-rose-400/40 bg-rose-500/15 text-rose-200"}`}>
          {connected ? "tempo real conectado" : "sem conexao em tempo real"}
        </div>
      </div>
    </section>
  );
}