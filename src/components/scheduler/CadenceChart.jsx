import { useState } from "react";
import { cn } from "@/lib/utils";
import { cadenceDays } from "@/lib/pagesData";

export default function CadenceChart() {
  const [range, setRange] = useState("7D");
  const max = Math.max(...cadenceDays.map((d) => d.value), 1);

  return (
    <section className="surface p-5 sm:p-6">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-[15px] font-extrabold tracking-tight text-brand-ink">
            Publishing Cadence & Volume
          </h2>
          <p className="text-[12px] text-muted-foreground">Automated publishing frequency</p>
        </div>
        <div className="flex rounded-full border border-border bg-white p-0.5">
          {["7D", "14D", "30D"].map((r) => (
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
      <div className="mt-5 flex h-40 items-end justify-between gap-2">
        {cadenceDays.map((d, i) => (
          <div key={i} className="flex flex-1 flex-col items-center gap-1.5">
            <div
              className="w-full rounded-t-lg bg-gradient-to-t from-brand-mango to-brand-tangerine"
              style={{ height: `${Math.max(6, (d.value / max) * 120)}px` }}
            />
            <span className="text-[11px] font-semibold text-muted-foreground">{d.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}