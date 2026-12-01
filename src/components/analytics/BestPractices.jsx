import { Lightbulb } from "lucide-react";
import { bestPractices } from "@/lib/platformData";

export default function BestPractices() {
  return (
    <div className="rounded-2xl border border-[#FDBA74] bg-[#FFF7ED] p-5">
      <div className="flex items-center gap-2">
        <span className="grid h-9 w-9 place-items-center rounded-xl bg-white text-muted-foreground">
          <Lightbulb className="h-4 w-4" />
        </span>
        <div>
          <h3 className="font-display text-[16px] font-extrabold tracking-tight text-brand-ink">Multi-Channel Social Insights — Algorithmic Best Practices</h3>
          <p className="text-[12px] text-brand-ink/60">Proven strategies to maximize reach on this channel</p>
        </div>
      </div>
      <div className="mt-4 grid gap-3 sm:grid-cols-3">
        {bestPractices.map((b, i) => (
          <div key={i} className="rounded-xl bg-white p-4 shadow-sm">
            <span className="grid h-7 w-7 place-items-center rounded-full bg-brand-violet text-[12px] font-bold text-white">{i + 1}</span>
            <p className="mt-2.5 text-[12.5px] leading-relaxed text-brand-ink/75">{b}</p>
          </div>
        ))}
      </div>
    </div>
  );
}