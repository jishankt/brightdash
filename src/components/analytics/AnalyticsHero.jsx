import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { platformFilters } from "@/lib/dashboardData";

const TIMEFRAMES = ["Hourly", "Daily", "Weekly", "Monthly", "Yearly", "All Time"];

export default function AnalyticsHero() {
  const [pf, setPf] = useState("all");
  const [tf, setTf] = useState("Weekly");
  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-display text-[26px] font-extrabold tracking-tight text-brand-ink">See what's resonating.</h1>
          <p className="text-[13px] text-muted-foreground">Analytics & insights — Example performance across your channels</p>
        </div>
        <div className="flex items-center gap-2">
          <button className="inline-flex items-center gap-1.5 rounded-full border border-border bg-white px-3.5 py-2 text-[12.5px] font-semibold text-brand-ink">
            Last 30 days <ChevronDown className="h-3.5 w-3.5" />
          </button>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-mint px-3 py-2 text-[12px] font-semibold text-brand-green">
            <span className="h-1.5 w-1.5 rounded-full bg-brand-green" /> 6/6 Active
          </span>
        </div>
      </div>

      <div className="surface mt-5 p-6">
        <h2 className="font-display text-[22px] font-extrabold tracking-tight text-brand-ink">Multi-Channel Social Insights</h2>
        <p className="mt-1.5 max-w-2xl text-[13.5px] text-muted-foreground">
          Unified cross-platform intelligence across LinkedIn, Instagram, Facebook, Pinterest, YouTube, and Google Business.
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          {platformFilters.map((p) => (
            <button
              key={p.key}
              onClick={() => setPf(p.key)}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[12.5px] font-semibold transition-colors",
                pf === p.key ? "border-brand-violet bg-brand-violet text-white" : "border-border bg-white text-muted-foreground hover:text-brand-ink"
              )}
            >
              {p.name} <span className={cn("rounded-full px-1.5 text-[10.5px]", pf === p.key ? "bg-white/20" : "bg-muted")}>{p.count}</span>
            </button>
          ))}
        </div>
        <div className="mt-4 flex flex-wrap gap-1.5 border-t border-border pt-4">
          {TIMEFRAMES.map((t) => (
            <button
              key={t}
              onClick={() => setTf(t)}
              className={cn(
                "rounded-full px-3 py-1.5 text-[12px] font-semibold transition-colors",
                tf === t ? "bg-brand-violet text-white" : "text-muted-foreground hover:text-brand-ink"
              )}
            >
              {t}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}