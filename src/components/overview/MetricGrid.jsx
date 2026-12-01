import { summary } from "@/lib/dashboardData";

function TargetRing() {
  const r = 26;
  const c = 2 * Math.PI * r;
  const pct = 1;
  return (
    <svg viewBox="0 0 64 64" className="h-14 w-14 -rotate-90">
      <circle cx="32" cy="32" r={r} fill="none" stroke="hsl(var(--muted))" strokeWidth="6" />
      <circle cx="32" cy="32" r={r} fill="none" stroke="#6D28D9" strokeWidth="6" strokeLinecap="round" strokeDasharray={c} strokeDashoffset={c - pct * c} />
    </svg>
  );
}

export default function MetricGrid() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {summary.map((m) => {
        const isTarget = m.label === "Monthly target";
        return (
          <div key={m.label} className="surface p-5">
            <p className="text-[12.5px] font-semibold text-muted-foreground">{m.label}</p>
            <div className="mt-3 flex items-end justify-between">
              {isTarget ? (
                <div className="flex items-center gap-3">
                  <span className="font-display text-[30px] font-extrabold leading-none text-foreground">{m.value}</span>
                  <TargetRing />
                </div>
              ) : (
                <span className="font-display text-[34px] font-extrabold leading-none text-foreground">{m.value}</span>
              )}
            </div>
            <p className="mt-3 text-[12px] font-medium text-muted-foreground">{m.note}</p>
            {isTarget && <p className="mt-1.5 text-[11px] text-muted-foreground/80">LinkedIn · Instagram · Facebook · Pinterest · YouTube · Google</p>}
          </div>
        );
      })}
    </div>
  );
}