const CELLS = [
  0.15, 0.3, 0.55, 0.8, 0.4, 0.2, 0.1,
  0.25, 0.7, 0.95, 0.6, 0.35, 0.2, 0.15,
  0.2, 0.45, 0.85, 0.9, 0.5, 0.25, 0.2,
  0.1, 0.3, 0.55, 0.4, 0.25, 0.15, 0.08,
  0.08, 0.18, 0.3, 0.22, 0.12, 0.08, 0.05,
]

function heatColor(value) {
  if (value > 0.8) return 'bg-slate-400'
  if (value > 0.55) return 'bg-slate-300'
  if (value > 0.3) return 'bg-slate-200'
  return 'bg-slate-100'
}

const KPIS = [
  { label: 'Abertas', value: '128' },
  { label: 'Em andamento', value: '64' },
  { label: 'Resolvidas', value: '891' },
]

export default function DashboardMockup({ compact = false }) {
  return (
    <div
      className={`overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-card ${compact ? 'h-full' : ''}`}
      role="img"
      aria-label="Exemplo de interface do painel. Os números 128, 64 e 891 são ilustrativos e não são resultados de um município."
    >
      <p className="bg-amber-100 px-4 py-2.5 text-center text-sm font-bold uppercase tracking-wide text-amber-950">
        Dados ilustrativos da interface
      </p>
      <p className="border-b border-amber-200 bg-amber-50 px-4 py-2 text-center text-xs leading-relaxed text-amber-950">
        Exemplo visual. Estes números e este mapa não são resultados de um município.
      </p>
      <div className="flex min-h-[320px]">
        <aside className="hidden w-16 flex-col gap-3 bg-navy p-3 sm:flex" aria-hidden="true">
          <span className="h-8 w-8 rounded-lg bg-action/80" />
          <span className="h-8 w-8 rounded-lg bg-white/10" />
          <span className="h-8 w-8 rounded-lg bg-white/10" />
          <span className="h-8 w-8 rounded-lg bg-white/10" />
        </aside>
        <div className="flex-1 bg-canvas p-4 sm:p-5">
          <div className="mb-3">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">Cockpit municipal</p>
            <p className="text-sm font-semibold text-navy">Painel do prefeito</p>
          </div>
          <div className="grid grid-cols-3 gap-2">
            {KPIS.map((kpi) => (
              <div key={kpi.label} className="rounded-xl border border-dashed border-slate-300 bg-white p-3">
                <p className="text-lg font-semibold text-slate-500">{kpi.value}</p>
                <p className="text-[10px] text-slate-500">{kpi.label}</p>
              </div>
            ))}
          </div>
          <div className="mt-3 rounded-xl bg-white p-3 shadow-sm">
            <p className="mb-2 text-[11px] font-semibold text-navy">Mapa de calor de exemplo</p>
            <div className="grid grid-cols-7 gap-1" aria-hidden="true">
              {CELLS.map((value, index) => (
                <span
                  key={index}
                  className={`h-6 rounded-sm sm:h-7 ${heatColor(value)}`}
                  style={{ opacity: 0.45 + value * 0.55 }}
                />
              ))}
            </div>
          </div>
          {!compact && (
            <div className="mt-3 space-y-2">
              {[
                ['Iluminação — Centro', 'Exemplo'],
                ['Pavimentação — Norte', 'Exemplo'],
              ].map(([title, meta]) => (
                <div key={title} className="flex items-center justify-between rounded-lg bg-white px-3 py-2 text-xs shadow-sm">
                  <span className="font-medium text-slate-600">{title}</span>
                  <span className="text-slate-500">{meta}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
