import { ArrowUpRight } from "lucide-react";
import { platformMetrics } from "@/lib/platformData";

export default function PlatformMetrics({ platform }) {
  const metrics = platformMetrics[platform] ?? platformMetrics.instagram;
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {metrics.map((m) => (
        <div key={m.label} className="surface p-5">
          <p className="text-[11px] font-bold uppercase tracking-wide text-muted-foreground">{m.label}</p>
          <p className="mt-2 font-display text-[28px] font-extrabold leading-none text-brand-ink">{m.value}</p>
          <p className="mt-3 inline-flex items-center gap-1 text-[12px] font-medium text-brand-violet">
            {m.note} <ArrowUpRight className="h-3 w-3" />
          </p>
        </div>
      ))}
    </div>
  );
}