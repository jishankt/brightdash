import { Calendar, Clock, Zap } from "lucide-react";
import { toast } from "sonner";
import { smartTimes } from "@/lib/composerData";

export default function SchedulingPanel() {
  return (
    <section className="surface p-5 sm:p-6">
      <h3 className="font-display text-[15px] font-extrabold tracking-tight text-brand-ink">
        Scheduled publish time (Optional)
      </h3>
      <div className="mt-4 flex flex-wrap items-center gap-2.5">
        <div className="inline-flex items-center gap-2 rounded-xl border border-border bg-white px-3 py-2.5">
          <Calendar className="h-4 w-4 text-brand-tangerine" />
          <input type="date" className="bg-transparent text-[13px] text-brand-ink outline-none" />
        </div>
        <div className="inline-flex items-center gap-2 rounded-xl border border-border bg-white px-3 py-2.5">
          <Clock className="h-4 w-4 text-brand-tangerine" />
          <input type="time" className="bg-transparent text-[13px] text-brand-ink outline-none" />
        </div>
        <button
          onClick={() => toast("Next free 9:00 AM slot booked")}
          className="rounded-xl border border-brand-tangerine/30 bg-brand-mint px-3.5 py-2.5 text-[12.5px] font-bold text-brand-tangerine hover:bg-brand-mint/70"
        >
          Next free 9:00 AM
        </button>
      </div>
      <div className="mt-3 inline-flex items-center gap-2 rounded-xl bg-brand-mint px-4 py-2.5 text-[12px] font-semibold text-brand-lagoon">
        <Zap className="h-3.5 w-3.5" /> No date chosen: button will Post Now and publish immediately to all selected
        networks!
      </div>
      <div className="mt-4">
        <p className="text-[11px] font-bold uppercase tracking-wide text-brand-ink/45">SmartQ Best Times</p>
        <div className="mt-2 flex flex-wrap gap-2">
          {smartTimes.map((s) => (
            <button
              key={s.label}
              onClick={() => toast(`Scheduled for ${s.label}`)}
              className="rounded-xl border border-border bg-white px-3.5 py-2 text-left hover:border-brand-tangerine/40"
            >
              <span className="block text-[12.5px] font-bold text-brand-ink">{s.label}</span>
              <span className="block text-[11px] text-muted-foreground">{s.note}</span>
            </button>
          ))}
        </div>
      </div>
      <label className="mt-4 inline-flex items-center gap-2 text-[12.5px] font-semibold text-brand-ink/80">
        <input type="checkbox" className="h-4 w-4 accent-brand-tangerine" /> Auto-Recycle as Evergreen (Re-queue every
        30 days)
      </label>
    </section>
  );
}