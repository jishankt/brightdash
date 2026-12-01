import { Clock, Save, Wand2 } from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import { autopilotThemes } from "@/lib/pagesData";

export default function AutopilotConfig() {
  return (
    <section className="surface p-5 sm:p-6">
      <div className="flex items-center justify-between gap-3">
        <h2 className="font-display text-[15px] font-extrabold tracking-tight text-brand-ink">
          Autopilot Configuration
        </h2>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-mint px-2.5 py-1 text-[11px] font-bold text-brand-lagoon">
          <span className="h-1.5 w-1.5 rounded-full bg-brand-lagoon" /> Autopilot Active
        </span>
      </div>
      <label className="mt-4 block">
        <span className="text-[12px] font-semibold text-brand-ink/70">Target niche & content themes</span>
        <input
          defaultValue="Contrarian developer opinions & engineering culture"
          className="mt-1.5 w-full rounded-xl border border-border bg-brand-cream/40 px-3.5 py-2.5 text-[13px] text-brand-ink outline-none focus:border-brand-tangerine/50 focus:ring-4 focus:ring-brand-tangerine/15"
        />
      </label>
      <div className="mt-3 flex flex-wrap gap-2">
        {autopilotThemes.map((t, i) => (
          <button
            key={t}
            onClick={() => toast(`Theme: ${t}`)}
            className={cn(
              "rounded-full border px-3 py-1.5 text-[11.5px] font-semibold transition-all",
              i === autopilotThemes.length - 1
                ? "border-brand-tangerine bg-brand-mint text-brand-tangerine"
                : "border-border bg-white text-brand-ink/70 hover:bg-muted"
            )}
          >
            {i === autopilotThemes.length - 1 ? "✓ " : ""}
            {t}
          </button>
        ))}
      </div>
      <label className="mt-4 block">
        <span className="text-[12px] font-semibold text-brand-ink/70">Target audience</span>
        <input
          defaultValue="Software engineers, tech founders, and engineering leaders"
          className="mt-1.5 w-full rounded-xl border border-border bg-brand-cream/40 px-3.5 py-2.5 text-[13px] text-brand-ink outline-none focus:border-brand-tangerine/50 focus:ring-4 focus:ring-brand-tangerine/15"
        />
      </label>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="text-[12px] font-semibold text-brand-ink/70">Daily scheduled time</span>
          <div className="mt-1.5 inline-flex w-full items-center gap-2 rounded-xl border border-border bg-white px-3 py-2.5">
            <Clock className="h-4 w-4 text-brand-tangerine" />
            <input type="time" defaultValue="09:00" className="w-full bg-transparent text-[13px] text-brand-ink outline-none" />
          </div>
        </label>
        <label className="block">
          <span className="text-[12px] font-semibold text-brand-ink/70">Cadence</span>
          <select
            defaultValue="Every day (7 days/week)"
            className="mt-1.5 w-full rounded-xl border border-border bg-white px-3.5 py-2.5 text-[13px] font-medium text-brand-ink outline-none focus:border-brand-tangerine/50"
          >
            <option>Every day (7 days/week)</option>
            <option>Weekdays only</option>
            <option>3× per week</option>
          </select>
        </label>
      </div>
      <div className="mt-4 grid gap-2 sm:grid-cols-4">
        <button
          onClick={() => toast("Settings saved")}
          className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-border bg-white py-2.5 text-[12.5px] font-bold text-brand-ink/80 hover:bg-muted"
        >
          <Save className="h-3.5 w-3.5" /> Save Settings
        </button>
        <button
          onClick={() => toast("Drafting next post…")}
          className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-brand-tangerine py-2.5 text-[12.5px] font-bold text-white"
        >
          <Wand2 className="h-3.5 w-3.5" /> Next Single Post
        </button>
        <button
          onClick={() => toast("Queuing 5 posts…")}
          className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-brand-tangerine py-2.5 text-[12.5px] font-bold text-white"
        >
          <Wand2 className="h-3.5 w-3.5" /> Queue Week (5)
        </button>
        <button
          onClick={() => toast("Queuing 20 posts…")}
          className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-brand-tangerine py-2.5 text-[12.5px] font-bold text-white"
        >
          <Wand2 className="h-3.5 w-3.5" /> Queue Month (20)
        </button>
      </div>
      <p className="mt-3 text-[11px] text-muted-foreground">AI Engine Status: Fallback template generator active</p>
    </section>
  );
}