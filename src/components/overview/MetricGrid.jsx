import { summary } from "@/lib/dashboardData";
import { cn } from "@/lib/utils";

const TONES = {
  lilac: "bg-brand-lilac",
  mint: "bg-brand-mint",
  lemon: "bg-brand-lemonSoft",
  blush: "bg-brand-blush",
};

function TargetRing() {
  const r = 26;
  const c = 2 * Math.PI * r;
  const pct = 1;
  return (
    <svg viewBox="0 0 64 64" className="h-16 w-16 -rotate-90">
      <circle cx="32" cy="32" r={r} fill="none" stroke="#ffffff" strokeWidth="6" opacity="0.5" />
      <circle cx="32" cy="32" r={r} fill="none" stroke="#7054D9" strokeWidth="6" strokeLinecap="round" strokeDasharray={c} strokeDashoffset={c - pct * c} />
    </svg>
  );
}

export default function MetricGrid() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {summary.map((m, i) => {
        const isTarget = m.label === "Monthly target";
        return (
          <div key={m.label} className={cn("rounded-2xl p-5", TONES[m.tone])}>
            <p className="text-[12.5px] font-semibold text-brand-ink/60">{m.label}</p>
            <div className="mt-2 flex items-end justify-between">
              {isTarget ? (
                <div className="flex items-center gap-3">
                  <span className="font-display text-[30px] font-extrabold leading-none text-brand-ink">{m.value}</span>
                  <TargetRing />
                </div>
              ) : (
                <span className="font-display text-[34px] font-extrabold leading-none text-brand-ink">{m.value}</span>
              )}
            </div>
            <p className="mt-3 text-[12px] font-medium text-brand-ink/55">{m.note}</p>
            {isTarget && <p className="mt-1 text-[11px] text-brand-ink/50">LinkedIn · Instagram · Facebook · Pinterest · YouTube · Google</p>}
          </div>
        );
      })}
    </div>
  );
}