export default function DarkGauge({ label = "Active Feed", value = 100, legend = [] }) {
  const rings = [
    { r: 52, color: legend[0]?.color ?? "#A78BFA", pct: 0.78 },
    { r: 40, color: legend[1]?.color ?? "#FBBF24", pct: 0.62 },
    { r: 28, color: legend[2]?.color ?? "#22D3EE", pct: 0.45 },
  ];
  const c = (r) => 2 * Math.PI * r;
  return (
    <div className="rounded-2xl bg-brand-ink p-5 text-white">
      <div className="flex items-center justify-between">
        <h3 className="font-display text-[15px] font-extrabold tracking-tight">Platform Engagement Share</h3>
        <span className="rounded-full bg-white/10 px-2.5 py-1 text-[10.5px] font-semibold text-white/70">Concentric Gauges</span>
      </div>
      <p className="text-[11.5px] text-white/50">Live distribution of interactions across verified networks</p>
      <div className="mt-4 flex items-center gap-6">
        <svg viewBox="0 0 128 128" className="h-36 w-36 shrink-0 -rotate-90">
          {rings.map((ring, i) => (
            <g key={i}>
              <circle cx="64" cy="64" r={ring.r} fill="none" stroke="#ffffff" strokeOpacity="0.08" strokeWidth="7" />
              <circle
                cx="64"
                cy="64"
                r={ring.r}
                fill="none"
                stroke={ring.color}
                strokeWidth="7"
                strokeLinecap="round"
                strokeDasharray={c(ring.r)}
                strokeDashoffset={c(ring.r) - ring.pct * c(ring.r)}
              />
            </g>
          ))}
        </svg>
        <div className="min-w-0">
          <p className="text-[11px] font-semibold uppercase tracking-wide text-white/50">{label}</p>
          <p className="font-display text-[28px] font-extrabold leading-none">{value}%</p>
          <div className="mt-3 space-y-1.5">
            {legend.map((l) => (
              <p key={l.name} className="flex items-center gap-2 text-[12.5px]">
                <span className="h-2 w-2 rounded-full" style={{ background: l.color }} />
                <span className="text-white/80">{l.name}</span>
                <span className="ml-auto font-semibold text-white">{l.value}</span>
              </p>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}