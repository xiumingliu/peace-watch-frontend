import { heatmapRegions, networkConnections, timelineSeries } from '@/data/analytics';
import { signals } from '@/data/signals';

export default function AnalyticsPage() {
  const totalEvents = signals.length;
  const highSeverity = signals.filter((signal) => signal.severity >= 4).length;
  const totalExposure = signals.reduce((sum, signal) => sum + signal.peopleAffected, 0);
  const avgImpact = signals.reduce((sum, signal) => sum + signal.impactScore, 0) / signals.length;
  const maxTimelineValue = Math.max(...timelineSeries.map((point) => point.value));

  return (
    <div className="flex h-[calc(100vh-3rem)] flex-col gap-6 overflow-y-auto pr-2">
      <header className="space-y-2">
        <p className="text-xs uppercase tracking-[0.25em] text-slate-500">System analytics</p>
        <h1 className="text-3xl font-semibold text-slate-900">Patterns & correlations</h1>
        <p className="text-sm text-slate-600">
          Monitor live velocity, geographic density, and cross-signal influence to uncover hidden escalation
          pathways.
        </p>
      </header>

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <AnalyticsStat label="Total crises" value={totalEvents} detail="Active records in the watchlist" />
        <AnalyticsStat label="High severity" value={highSeverity} detail="Level 4 and 5 signals" />
        <AnalyticsStat
          label="Estimated exposure"
          value={`${totalExposure.toLocaleString()}`}
          detail="People within affected geographies"
        />
        <AnalyticsStat
          label="Avg. impact confidence"
          value={`${Math.round(avgImpact * 100)}%`}
          detail="Blended confidence across domains"
        />
      </section>

      <section className="grid gap-6 lg:grid-cols-2">
        <div className="card p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.25em] text-slate-500">Temporal velocity</p>
              <h2 className="text-xl font-semibold text-slate-900">Signals over time</h2>
            </div>
            <span className="badge bg-slate-100 text-slate-700">Last 7 days</span>
          </div>
          <div className="mt-6 space-y-4">
            {timelineSeries.map((point) => (
              <div key={point.label}>
                <div className="flex items-center justify-between text-xs text-slate-500">
                  <span>{point.label}</span>
                  <span>{point.value} events</span>
                </div>
                <div className="mt-1 h-2 rounded-full bg-slate-100">
                  <div
                    className="h-2 rounded-full bg-gradient-to-r from-brand-light to-danger-500 transition-all"
                    style={{ width: `${(point.value / maxTimelineValue) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="card p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.25em] text-slate-500">Geo-distribution</p>
              <h2 className="text-xl font-semibold text-slate-900">Regional heatmap</h2>
            </div>
            <span className="badge bg-slate-900 text-white border border-slate-900/10">Density</span>
          </div>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {heatmapRegions.map((region) => (
              <div
                key={region.region}
                className="relative overflow-hidden rounded-3xl border border-slate-100 bg-white/70 p-4 shadow-inner"
              >
                <div
                  className="absolute inset-0 bg-gradient-to-br from-danger-200 to-brand-light"
                  style={{ opacity: region.intensity }}
                />
                <div className="relative">
                  <p className="text-sm font-semibold text-slate-900">{region.region}</p>
                  <p className="text-xs text-slate-600">Signal density</p>
                  <div className="mt-3 h-1.5 rounded-full bg-white/50">
                    <div
                      className="h-1.5 rounded-full bg-danger-500"
                      style={{ width: `${Math.round(region.intensity * 100)}%` }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-2">
        <div className="card p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.25em] text-slate-500">Influence graph</p>
              <h2 className="text-xl font-semibold text-slate-900">Inter-signal connections</h2>
            </div>
            <span className="badge bg-slate-100 text-slate-700">Correlation model</span>
          </div>
          <div className="mt-6 space-y-5">
            {networkConnections.map((connection, index) => {
              const gradientId = `connection-gradient-${index}`;
              return (
                <div
                  key={`${connection.source}-${connection.target}`}
                  className="space-y-3 rounded-3xl border border-slate-100 bg-white/80 p-4"
                >
                  <div className="flex items-center gap-3 text-sm text-slate-600">
                    <span className="flex-1 font-semibold text-slate-900">{connection.source}</span>
                    <span className="text-[11px] uppercase tracking-[0.2em] text-slate-500">links</span>
                    <span className="flex-1 text-right font-semibold text-slate-900">{connection.target}</span>
                  </div>
                  <div className="h-16">
                    <svg viewBox="0 0 200 60" className="h-full w-full">
                      <path
                        d="M10 50 C 70 10, 130 10, 190 50"
                        fill="none"
                        stroke={`url(#${gradientId})`}
                        strokeWidth={connection.strength * 6 + 1}
                        strokeLinecap="round"
                      />
                      <defs>
                        <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="0%">
                          <stop offset="0%" stopColor="#94a3b8" />
                          <stop offset="100%" stopColor="#e63946" />
                        </linearGradient>
                      </defs>
                    </svg>
                  </div>
                  <div className="flex items-center justify-between text-xs text-slate-500">
                    <span>Strength</span>
                    <span>{Math.round(connection.strength * 100)}%</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
        <div className="card p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.25em] text-slate-500">Domain mix</p>
              <h2 className="text-xl font-semibold text-slate-900">Severity distribution</h2>
            </div>
            <span className="badge bg-slate-100 text-slate-700">Live</span>
          </div>
          <div className="mt-6 space-y-4">
            {[1, 2, 3, 4, 5].map((level) => {
              const count = signals.filter((signal) => signal.severity === level).length;
              const pct = (count / signals.length) * 100;
              return (
                <div key={level}>
                  <div className="flex items-center justify-between text-xs text-slate-500">
                    <span>Severity {level}</span>
                    <span>{count} events</span>
                  </div>
                  <div className="mt-1 h-2 rounded-full bg-slate-100">
                    <div
                      className="h-2 rounded-full bg-slate-900"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
          <div className="mt-6 rounded-3xl border border-slate-100 bg-white/80 p-4 text-sm text-slate-600">
            Heat signatures highlight clusters in Sahel, Bay of Bengal, and Kharkiv corridors. Combine with
            the connection graph to trace cascading risks.
          </div>
        </div>
      </section>
    </div>
  );
}

function AnalyticsStat({
  label,
  value,
  detail
}: {
  label: string;
  value: string | number;
  detail: string;
}) {
  return (
    <div className="card p-5">
      <p className="text-xs uppercase tracking-[0.25em] text-slate-500">{label}</p>
      <p className="text-3xl font-semibold text-slate-900">{value}</p>
      <p className="text-xs text-slate-600">{detail}</p>
    </div>
  );
}
