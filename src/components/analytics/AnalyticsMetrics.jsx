import { analyticsMetrics } from "@/lib/platformData";

export default function AnalyticsMetrics() {
  return (
    <div className="space-y-4">
      <div className="surface flex flex-wrap items-center gap-4 p-5">
        <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand-violetSoft text-brand-violet">
          <span className="text-[14px] font-extrabold">6</span>
        </span>
        <div className="min-w-0">
          <p className="font-display text-[16px] font-extrabold tracking-tight text-brand-ink">Omni-Channel Suite</p>
          <p className="text-[13px] text-muted-foreground">All 6 connected networks</p>
        </div>
        <p className="ml-auto text-[12.5px] font-medium text-brand-ink/70">Optimal Posting Window: Daily Cadence between 09:00 AM - 12:00 PM</p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {analyticsMetrics.map((m) => (
          <div key={m.label} className="surface p-5">
            <p className="text-[11px] font-bold uppercase tracking-wide text-muted-foreground">{m.label}</p>
            <p className="mt-2 font-display text-[28px] font-extrabold leading-none text-brand-ink">{m.value}</p>
            <p className="mt-3 text-[12px] font-medium text-brand-ink/55">{m.note}</p>
          </div>
        ))}
      </div>
    </div>
  );
}