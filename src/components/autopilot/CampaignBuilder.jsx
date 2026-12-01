import { useState } from "react";
import { Calendar, Clock, Sparkles } from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import { campaignChannels } from "@/lib/pagesData";

export default function CampaignBuilder() {
  const [on, setOn] = useState(campaignChannels.map((c) => c.key));
  const toggle = (k) => setOn((p) => (p.includes(k) ? p.filter((x) => x !== k) : [...p, k]));

  return (
    <section className="surface p-5 sm:p-6">
      <div className="flex items-center gap-2">
        <span className="rounded-full bg-brand-mint px-2.5 py-1 text-[10.5px] font-bold uppercase tracking-wide text-brand-lagoon">
          Campaign Builder
        </span>
        <h2 className="font-display text-[15px] font-extrabold tracking-tight text-brand-ink">
          Custom Date Range Campaign Scheduler
        </h2>
      </div>
      <p className="mt-1.5 text-[12px] text-muted-foreground">
        Select a Starting Date and Ending Date to batch-generate and schedule unique AI posts for your entire window.
      </p>
      <div className="mt-4 grid gap-3 sm:grid-cols-4">
        <label className="block">
          <span className="text-[11px] font-semibold text-brand-ink/70">STARTING DATE</span>
          <div className="mt-1 inline-flex w-full items-center gap-2 rounded-xl border border-border bg-white px-3 py-2.5">
            <Calendar className="h-4 w-4 text-brand-tangerine" />
            <input type="date" defaultValue="2026-12-01" className="w-full bg-transparent text-[12.5px] text-brand-ink outline-none" />
          </div>
        </label>
        <label className="block">
          <span className="text-[11px] font-semibold text-brand-ink/70">ENDING DATE</span>
          <div className="mt-1 inline-flex w-full items-center gap-2 rounded-xl border border-border bg-white px-3 py-2.5">
            <Calendar className="h-4 w-4 text-brand-tangerine" />
            <input type="date" defaultValue="2026-12-08" className="w-full bg-transparent text-[12.5px] text-brand-ink outline-none" />
          </div>
        </label>
        <label className="block">
          <span className="text-[11px] font-semibold text-brand-ink/70">DAILY TIME SLOT</span>
          <div className="mt-1 inline-flex w-full items-center gap-2 rounded-xl border border-border bg-white px-3 py-2.5">
            <Clock className="h-4 w-4 text-brand-tangerine" />
            <input type="time" defaultValue="09:00" className="w-full bg-transparent text-[12.5px] text-brand-ink outline-none" />
          </div>
        </label>
        <label className="inline-flex items-center gap-2 self-end pb-2.5 text-[12px] font-semibold text-brand-ink/80">
          <input type="checkbox" defaultChecked className="h-4 w-4 accent-brand-tangerine" /> Skip Weekends (Mon-Fri)
        </label>
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        {campaignChannels.map((c) => {
          const active = on.includes(c.key);
          return (
            <button
              key={c.key}
              onClick={() => toggle(c.key)}
              className={cn(
                "inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-[12px] font-semibold transition-all",
                active ? "border-transparent text-white" : "border-border bg-white text-brand-ink/70 hover:bg-muted"
              )}
              style={active ? { backgroundColor: c.tint } : undefined}
            >
              <span className="grid h-5 w-5 place-items-center rounded-full bg-white/25 text-[9px] font-extrabold">
                {c.mark}
              </span>
              {c.label}
            </button>
          );
        })}
      </div>
      <button
        onClick={() => toast("Generating & scheduling range…")}
        className="mt-4 inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-brand-tangerine px-4 py-3 text-[13px] font-bold text-white sm:w-auto"
      >
        <Sparkles className="h-4 w-4" /> Generate & Schedule Range
      </button>
    </section>
  );
}