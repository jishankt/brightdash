import { useState } from "react";
import { cn } from "@/lib/utils";
import { queuePlatforms } from "@/lib/pagesData";

export default function QueueOverview() {
  const [range, setRange] = useState("Week");
  const total = queuePlatforms.reduce((s, p) => s + p.count, 0);
  const R = 52;
  const C = 2 * Math.PI * R;

  return (
    <section className="surface p-5 sm:p-6">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-[15px] font-extrabold tracking-tight text-brand-ink">Multi-Channel Queue</h2>
          <p className="text-[12px] text-muted-foreground">Live scheduled posts by platform</p>
        </div>
        <div className="flex rounded-full border border-border bg-white p-0.5">
          {["All", "Week", "Month"].map((r) => (
            <button
              key={r}
              onClick={() => setRange(r)}
              className={cn(
                "rounded-full px-2.5 py-1 text-[11px] font-bold",
                range === r ? "bg-brand-tangerine text-white" : "text-brand-ink/60"
              )}
            >
              {r}
            </button>
          ))}
        </div>
      </div>
      <div className="mt-4 flex items-center gap-5">
        <div className="relative grid h-32 w-32 shrink-0 place-items-center">
          <svg viewBox="0 0 120 120" className="h-full w-full -rotate-90">
            <circle cx="60" cy="60" r={R} fill="none" stroke="#E2E8F0" strokeWidth="12" />
            <circle
              cx="60"
              cy="60"
              r={R}
              fill="none"
              stroke="#2563EB"
              strokeWidth="12"
              strokeLinecap="round"
              strokeDasharray={`${(total / 394) * C} ${C}`}
            />
          </svg>
          <div className="absolute text-center">
            <p className="font-display text-[26px] font-extrabold leading-none text-brand-ink">{total}</p>
            <p className="text-[10px] text-muted-foreground">active</p>
          </div>
        </div>
        <ul className="flex-1 space-y-2">
          {queuePlatforms.map((p) => (
            <li key={p.label} className="flex items-center gap-2.5 text-[12.5px]">
              <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: p.tint }} />
              <span className="font-semibold text-brand-ink">{p.label}</span>
              <span className="ml-auto font-bold text-muted-foreground">{p.count} posts</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}