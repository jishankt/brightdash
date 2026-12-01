export default function DarkGauge({ label = "Active Feed", value = 100, legend = [] }) {
  const rings = [
    { r: 52, color: legend[0]?.color ?? "#A78BFA", pct: 0.78 },
    { r: 40, color: legend[1]?.color ?? "#FBBF24", pct: 0.62 },
    { r: 28, color: legend[2]?.color ?? "#22D3EE", pct: 0.45 },
  ];
  const c = (r) => 2 * Math.PI * r;
  return (
    <div className="surface p-5">
      <div className="flex items-center justify-between gap-2">
        <h3 className="font-heading text-[15px] font-extrabold tracking-tight text-foreground">Platform Engagement Share</h3>
        <span className="shrink-0 rounded-full bg-muted px-2.5 py-1 text-[10.5px] font-semibold text-muted-foreground">Concentric Gauges</span>
      </div>
      <p className="text-[11.5px] text-muted-foreground">Live distribution of interactions across verified networks</p>
      <div className="mt-4 flex items-center gap-6">
        <svg viewBox="0 0 128 128" className="h-36 w-36 shrink-0 -rotate-90">
          {rings.map((ring, i) => (
            <g key={i}>
              <circle cx="64" cy="64" r={ring.r} fill="none" strokeWidth="7" style={{ stroke: "hsl(var(--border))" }} />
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
          <p className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">{label}</p>
          <p className="font-heading text-[28px] font-extrabold leading-none text-foreground">{value}%</p>
          <div className="mt-3 space-y-1.5">
            {legend.map((l) => (
              <p key={l.name} className="flex items-center gap-2 text-[12.5px]">
                <span className="h-2 w-2 rounded-full" style={{ background: l.color }} />
                <span className="text-foreground/80">{l.name}</span>
                <span className="ml-auto font-semibold text-foreground">{l.value}</span>
              </p>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}