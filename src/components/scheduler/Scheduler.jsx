import { useState } from "react";
import { Plus, Search, Download, Upload, CalendarX, Clock } from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import { schedulerQueues, cadence } from "@/lib/dashboardData";

function CadenceChart() {
  const max = Math.max(...cadence.map((d) => d.value));
  return (
    <div className="flex h-40 items-end justify-between gap-2 pt-2">
      {cadence.map((d, i) => (
        <div key={i} className="flex flex-1 flex-col items-center gap-2">
          <div className="flex w-full flex-1 items-end">
            <div
              className="w-full rounded-t-lg bg-gradient-to-t from-brand-violet/30 to-brand-violet transition-all"
              style={{ height: `${(d.value / max) * 100}%` }}
            />
          </div>
          <span className="text-[11px] font-semibold text-muted-foreground">{d.label}</span>
        </div>
      ))}
    </div>
  );
}

const VIEWS = ["Queue", "Table", "Calendar"];

export default function Scheduler() {
  const [view, setView] = useState("Queue");
  const [range, setRange] = useState("7D");

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-display text-[26px] font-extrabold tracking-tight text-brand-ink sm:text-[30px]">
            A little planning. A lot of presence.
          </h1>
          <p className="mt-1 text-[13px] text-muted-foreground">0 posts scheduled · All times in UTC</p>
        </div>
        <button
          onClick={() => toast("The composer is next up.")}
          className="inline-flex items-center gap-1.5 rounded-full bg-brand-violet px-4 py-2.5 text-[12.5px] font-bold text-white"
        >
          <Plus className="h-3.5 w-3.5" /> Create post
        </button>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <section className="surface p-5">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-[16px] font-extrabold tracking-tight text-brand-ink">Multi-channel queue</h2>
            <div className="flex gap-1 rounded-full bg-muted p-1">
              {["All", "Week", "Month"].map((r) => (
                <button key={r} className="rounded-full px-2.5 py-1 text-[11.5px] font-semibold text-brand-ink/60 hover:text-brand-ink">
                  {r}
                </button>
              ))}
            </div>
          </div>
          <div className="mt-4 flex items-center gap-5">
            <div className="relative grid h-24 w-24 place-items-center">
              <svg viewBox="0 0 100 100" className="h-24 w-24 -rotate-90">
                <circle cx="50" cy="50" r="42" fill="none" stroke="#EFEAF7" strokeWidth="10" />
                <circle cx="50" cy="50" r="42" fill="none" stroke="#10B981" strokeWidth="10" strokeLinecap="round" strokeDasharray="264" strokeDashoffset="264" />
              </svg>
              <div className="absolute text-center">
                <p className="font-display text-[22px] font-extrabold leading-none text-brand-ink">0</p>
                <p className="text-[10px] font-semibold text-muted-foreground">Active</p>
              </div>
            </div>
            <ul className="flex-1 space-y-2">
              {schedulerQueues.map((q) => (
                <li key={q.key} className="flex items-center gap-2.5 text-[12.5px]">
                  <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: q.color }} />
                  <span className="font-semibold text-brand-ink">{q.name}</span>
                  <span className="ml-auto text-muted-foreground">{q.count} posts</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="surface p-5">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-display text-[16px] font-extrabold tracking-tight text-brand-ink">Publishing cadence</h2>
              <p className="text-[12px] text-muted-foreground">Automated publishing frequency</p>
            </div>
            <div className="flex gap-1 rounded-full bg-muted p-1">
              {["7D", "14D", "30D"].map((r) => (
                <button
                  key={r}
                  onClick={() => setRange(r)}
                  className={cn("rounded-full px-2.5 py-1 text-[11.5px] font-semibold", range === r ? "bg-brand-violet text-white" : "text-brand-ink/60")}
                >
                  {r}
                </button>
              ))}
            </div>
          </div>
          <div className="mt-4">
            <CadenceChart />
          </div>
        </section>
      </div>

      <section className="surface p-5">
        <div className="flex flex-wrap items-center gap-2">
          <input type="date" className="field max-w-[170px]" />
          <span className="text-muted-foreground">→</span>
          <input type="date" className="field max-w-[170px]" />
          <div className="relative min-w-[180px] flex-1">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input placeholder="Search scheduled posts..." className="h-9 w-full rounded-full border border-border bg-white pl-9 pr-3 text-[12.5px] outline-none placeholder:text-muted-foreground/80 focus:border-brand-violet/50 focus:ring-4 focus:ring-brand-violet/10" />
          </div>
          <select className="h-9 rounded-full border border-border bg-white px-3 text-[12px] font-semibold text-brand-ink outline-none">
            <option>All channels</option>
            <option>Instagram</option>
            <option>LinkedIn</option>
          </select>
          <button onClick={() => toast("Export is next up.")} className="inline-flex items-center gap-1.5 rounded-full border border-border bg-white px-3 py-1.5 text-[12px] font-semibold text-brand-ink hover:bg-muted/60">
            <Download className="h-3.5 w-3.5" /> Export
          </button>
          <button onClick={() => toast("CSV upload is next up.")} className="inline-flex items-center gap-1.5 rounded-full border border-border bg-white px-3 py-1.5 text-[12px] font-semibold text-brand-ink hover:bg-muted/60">
            <Upload className="h-3.5 w-3.5" /> Bulk CSV
          </button>
        </div>

        <div className="mt-4 flex items-center gap-2 border-b border-border pb-3">
          {VIEWS.map((v) => (
            <button
              key={v}
              onClick={() => setView(v)}
              className={cn(
                "rounded-full px-3 py-1.5 text-[12.5px] font-semibold transition-colors",
                view === v ? "bg-brand-violetSoft text-brand-violet" : "text-brand-ink/60 hover:bg-muted/60"
              )}
            >
              {v}
            </button>
          ))}
        </div>

        <div className="mt-6 flex flex-col items-center justify-center py-10 text-center">
          <span className="grid h-16 w-16 place-items-center rounded-full bg-brand-violetSoft text-brand-violet">
            <CalendarX className="h-7 w-7" />
          </span>
          <p className="mt-4 text-[14px] font-bold text-brand-ink">Your publishing queue is currently clear</p>
          <p className="mt-1 max-w-sm text-[12.5px] text-muted-foreground">
            Queue posts into automated daily slots to maintain continuous organic reach.
          </p>
          <button
            onClick={() => toast("The composer is next up.")}
            className="mt-5 inline-flex items-center gap-1.5 rounded-full bg-brand-violet px-4 py-2.5 text-[12.5px] font-bold text-white"
          >
            <Clock className="h-3.5 w-3.5" /> Queue post at 09:00 AM
          </button>
        </div>
      </section>
    </div>
  );
}