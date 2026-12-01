import { Calendar, Search, Download, Upload, CalendarDays } from "lucide-react";
import { toast } from "sonner";

const TABS = [
  { label: "Active", count: 0 },
  { label: "All", count: 394 },
  { label: "History", count: 394 },
  { label: "AI Autopilot", count: 2 },
];

export default function PipelineQueue() {
  return (
    <section className="surface p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-[15px] font-extrabold tracking-tight text-brand-ink">
            Scheduled Pipeline Queue
          </h2>
          <p className="text-[12px] text-muted-foreground">Review, manage and trigger queued posts across channels</p>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {TABS.map((t) => (
            <button
              key={t.label}
              className="rounded-full border border-border bg-white px-3 py-1.5 text-[11.5px] font-semibold text-brand-ink/70 hover:bg-muted"
            >
              {t.label}{" "}
              <span className="ml-1 rounded-full bg-muted px-1.5 text-[10px] font-bold text-brand-ink/60">
                {t.count}
              </span>
            </button>
          ))}
        </div>
      </div>
      <div className="mt-4 flex flex-wrap items-center gap-2.5">
        <div className="inline-flex items-center gap-2 rounded-xl border border-border bg-white px-3 py-2">
          <Calendar className="h-4 w-4 text-brand-tangerine" />
          <input type="date" className="bg-transparent text-[12.5px] text-brand-ink outline-none" />
        </div>
        <div className="flex flex-1 items-center gap-2 rounded-full border border-border bg-brand-cream/40 px-3.5 py-2">
          <Search className="h-4 w-4 text-muted-foreground" />
          <input
            placeholder="Search queue…"
            className="w-full bg-transparent text-[12.5px] text-brand-ink outline-none placeholder:text-muted-foreground/70"
          />
        </div>
        <select className="rounded-full border border-border bg-white px-3 py-2 text-[12px] font-semibold text-brand-ink/70">
          <option>All Channels</option>
        </select>
        <button
          onClick={() => toast("Exporting CSV…")}
          className="inline-flex items-center gap-1.5 rounded-full border border-border bg-white px-3 py-2 text-[12px] font-semibold text-brand-ink/70 hover:bg-muted"
        >
          <Download className="h-3.5 w-3.5" /> Export
        </button>
        <button
          onClick={() => toast("Upload CSV…")}
          className="inline-flex items-center gap-1.5 rounded-full border border-border bg-white px-3 py-2 text-[12px] font-semibold text-brand-ink/70 hover:bg-muted"
        >
          <Upload className="h-3.5 w-3.5" /> Bulk CSV
        </button>
      </div>
      <div className="mt-5 flex flex-col items-center gap-3 rounded-2xl border border-dashed border-border bg-brand-cream/40 px-5 py-12 text-center">
        <CalendarDays className="h-9 w-9 text-brand-tangerine" />
        <p className="font-display text-[16px] font-extrabold text-brand-ink">Your publishing queue is currently clear</p>
        <p className="max-w-md text-[12.5px] text-muted-foreground">
          Queue posts into automated daily slots to maintain continuous organic reach.
        </p>
        <button
          onClick={() => toast("Queuing post at 09:00 AM…")}
          className="mt-1 inline-flex items-center gap-1.5 rounded-full bg-brand-tangerine px-4 py-2.5 text-[12.5px] font-bold text-white"
        >
          <CalendarDays className="h-3.5 w-3.5" /> Queue Post at 09:00 AM
        </button>
      </div>
    </section>
  );
}