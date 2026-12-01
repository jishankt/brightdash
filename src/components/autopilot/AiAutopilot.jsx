import { useState } from "react";
import { Sparkles, Check, Bot, Plus, CalendarRange, Clock, Zap } from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import { targetChannels } from "@/lib/dashboardData";

const THEMES = [
  "AI engineering & building with LLMs",
  "SaaS growth, bootstrapping & product lessons",
  "Software architecture & clean code frameworks",
  "Tech career lessons, leadership & hiring",
  "Contrarian developer opinions & engineering culture",
];

const TONES = [
  { key: "thought", name: "Thought leader", desc: "Bold, forward-looking insights & industry paradigms" },
  { key: "story", name: "Storyteller", desc: "Honest builder journeys, pivot moments & key lessons" },
  { key: "tactical", name: "Tactical breakdown", desc: "Step-by-step checklists & actionable frameworks" },
  { key: "punchy", name: "Punchy & minimal", desc: "High-signal one-liners with crisp white space" },
];

export default function AiAutopilot() {
  const [niche, setNiche] = useState(THEMES[4]);
  const [audience, setAudience] = useState("Software engineers, tech founders, and engineering leaders");
  const [time, setTime] = useState("09:00");
  const [cadence, setCadence] = useState("Every day (7 days/week)");
  const [tone, setTone] = useState("thought");
  const [range, setRange] = useState("Next 7 Days");
  const [channels, setChannels] = useState(() => new Set(["linkedin", "instagram", "facebook", "pinterest", "youtube"]));
  const [skipWeekends, setSkipWeekends] = useState(true);

  const toggleChannel = (key) =>
    setChannels((prev) => {
      const next = new Set(prev);
      next.has(key) ? next.delete(key) : next.add(key);
      return next;
    });

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-display text-[26px] font-extrabold tracking-tight text-brand-ink sm:text-[30px]">
            Your voice. A little more often.
          </h1>
          <p className="mt-1 text-[13px] text-muted-foreground">AI autopilot · Ideas on demand, with you in the loop</p>
        </div>
        <button
          onClick={() => toast("Draft generation is next up.")}
          className="inline-flex items-center gap-1.5 rounded-full bg-brand-violet px-4 py-2.5 text-[13px] font-bold text-white shadow-[0_14px_28px_-16px_rgba(109,40,217,0.9)] transition-transform hover:-translate-y-0.5"
        >
          <Sparkles className="h-3.5 w-3.5" /> Generate 5 drafts
        </button>
      </div>

      <div className="grid gap-4 lg:grid-cols-5">
        <section className="surface p-5 lg:col-span-3">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-display text-[16px] font-extrabold tracking-tight text-brand-ink">Autopilot configuration</h2>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-violetSoft px-2.5 py-1 text-[11px] font-bold text-brand-violet">
              <span className="h-1.5 w-1.5 rounded-full bg-brand-violet" /> Autopilot active
            </span>
          </div>

          <label className="field-label">Target niche & content themes</label>
          <input value={niche} onChange={(e) => setNiche(e.target.value)} className="field mt-1.5" />

          <div className="mt-3 flex flex-wrap gap-2">
            {THEMES.map((t) => {
              const active = t === niche;
              return (
                <button
                  key={t}
                  onClick={() => setNiche(t)}
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[12px] font-semibold transition-colors",
                    active ? "border-brand-violet bg-brand-violet text-white" : "border-border bg-white text-brand-ink/70 hover:bg-muted/60"
                  )}
                >
                  {active ? <Check className="h-3 w-3" /> : <Plus className="h-3 w-3" />} {t}
                </button>
              );
            })}
          </div>

          <div className="mt-4">
            <label className="field-label">Target audience</label>
            <input value={audience} onChange={(e) => setAudience(e.target.value)} className="field mt-1.5" />
          </div>

          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <div>
              <label className="field-label">Daily scheduled time</label>
              <input type="time" value={time} onChange={(e) => setTime(e.target.value)} className="field mt-1.5" />
            </div>
            <div>
              <label className="field-label">Cadence</label>
              <select value={cadence} onChange={(e) => setCadence(e.target.value)} className="field mt-1.5">
                <option>Every day (7 days/week)</option>
                <option>Weekdays (Mon–Fri)</option>
                <option>3x per week</option>
              </select>
            </div>
          </div>

          <div className="mt-5 grid gap-2 sm:grid-cols-2">
            <button onClick={() => toast("Settings saved (preview).")} className="rounded-full bg-brand-violet px-4 py-2.5 text-[12.5px] font-bold text-white">Save settings</button>
            <button onClick={() => toast("Draft generation is next up.")} className="inline-flex items-center justify-center gap-1.5 rounded-full border border-brand-violet/40 bg-brand-violetSoft px-4 py-2.5 text-[12.5px] font-bold text-brand-violet">
              <Sparkles className="h-3.5 w-3.5" /> Next single post
            </button>
            <button onClick={() => toast("Queue generation is next up.")} className="inline-flex items-center justify-center gap-1.5 rounded-full border border-brand-violet/40 bg-brand-violetSoft px-4 py-2.5 text-[12.5px] font-bold text-brand-violet">
              <Sparkles className="h-3.5 w-3.5" /> Queue week (5 posts)
            </button>
            <button onClick={() => toast("Queue generation is next up.")} className="inline-flex items-center justify-center gap-1.5 rounded-full border border-brand-violet/40 bg-brand-violetSoft px-4 py-2.5 text-[12.5px] font-bold text-brand-violet">
              <Sparkles className="h-3.5 w-3.5" /> Queue month (20 posts)
            </button>
          </div>
        </section>

        <section className="surface p-5 lg:col-span-2">
          <h2 className="font-display text-[16px] font-extrabold tracking-tight text-brand-ink">Authoring tone</h2>
          <div className="mt-3 space-y-2.5">
            {TONES.map((t) => {
              const active = tone === t.key;
              return (
                <button
                  key={t.key}
                  onClick={() => setTone(t.key)}
                  className={cn(
                    "w-full rounded-xl border p-3.5 text-left transition-colors",
                    active ? "border-brand-violet bg-brand-violetSoft" : "border-border bg-white hover:bg-muted/50"
                  )}
                >
                  <p className={cn("text-[13.5px] font-bold", active ? "text-brand-violet" : "text-brand-ink")}>{t.name}</p>
                  <p className="mt-0.5 text-[11.5px] text-muted-foreground">{t.desc}</p>
                </button>
              );
            })}
          </div>
          <div className="mt-4 rounded-xl bg-muted/60 p-3.5">
            <p className="text-[11.5px] font-bold uppercase tracking-wide text-brand-ink/50">AI engine status</p>
            <p className="mt-1 text-[12.5px] text-muted-foreground">Fallback template generator active</p>
          </div>
        </section>
      </div>

      <section className="surface p-5">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-mint px-2.5 py-1 text-[11px] font-bold text-brand-green">
            <CalendarRange className="h-3 w-3" /> Campaign builder
          </span>
          <h2 className="font-display text-[15px] font-extrabold tracking-tight text-brand-ink">Custom date range campaign scheduler</h2>
        </div>
        <p className="mt-1 text-[12.5px] text-muted-foreground">
          Pick a starting and ending date to batch-generate and schedule unique AI posts across the window.
        </p>

        <div className="mt-3 flex flex-wrap gap-2">
          {["Next 7 Days", "Next 14 Days", "Next 30 Days"].map((p) => (
            <button
              key={p}
              onClick={() => setRange(p)}
              className={cn(
                "rounded-full border px-3 py-1.5 text-[12px] font-semibold transition-colors",
                range === p ? "border-brand-violet bg-brand-violet text-white" : "border-border bg-white text-brand-ink/70 hover:bg-muted/60"
              )}
            >
              {p}
            </button>
          ))}
        </div>

        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <label className="field-label">Starting date</label>
            <input type="date" defaultValue="2026-12-01" className="field mt-1.5" />
          </div>
          <div>
            <label className="field-label">Ending date</label>
            <input type="date" defaultValue="2026-12-08" className="field mt-1.5" />
          </div>
          <div>
            <label className="field-label">Daily time slot</label>
            <input type="time" defaultValue="09:00" className="field mt-1.5" />
          </div>
          <div>
            <label className="field-label">Schedule rules</label>
            <label className="mt-1.5 flex items-center gap-2 text-[12.5px] font-medium text-brand-ink/70">
              <input type="checkbox" checked={skipWeekends} onChange={(e) => setSkipWeekends(e.target.checked)} className="h-4 w-4 rounded border-border accent-brand-violet" /> Skip weekends (Mon–Fri)
            </label>
          </div>
        </div>

        <div className="mt-4">
          <label className="field-label">Target channels</label>
          <div className="mt-1.5 flex flex-wrap gap-2">
            {targetChannels.map((ch) => {
              const active = channels.has(ch.key);
              return (
                <button
                  key={ch.key}
                  onClick={() => toggleChannel(ch.key)}
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[12px] font-semibold transition-colors",
                    active ? "border-brand-violet bg-brand-violet text-white" : "border-border bg-white text-brand-ink/70 hover:bg-muted/60"
                  )}
                >
                  <span className="h-2 w-2 rounded-full" style={{ backgroundColor: active ? "#fff" : ch.color }} />
                  {ch.name}
                </button>
              );
            })}
          </div>
        </div>

        <button
          onClick={() => toast("Campaign scheduling is next up.")}
          className="mt-5 inline-flex items-center gap-1.5 rounded-full bg-brand-green px-5 py-2.5 text-[12.5px] font-bold text-white transition-transform hover:-translate-y-0.5"
        >
          <Zap className="h-3.5 w-3.5" /> Generate & schedule range
        </button>
      </section>

      <section className="surface p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <h2 className="font-display text-[16px] font-extrabold tracking-tight text-brand-ink">AI scheduled queue</h2>
            <span className="rounded-full bg-muted px-2.5 py-1 text-[11.5px] font-bold text-brand-ink/60">0 upcoming</span>
          </div>
          <div className="flex gap-2">
            <button onClick={() => toast("Queue generation is next up.")} className="rounded-full border border-border bg-white px-3 py-1.5 text-[12px] font-semibold text-brand-ink/70 hover:bg-muted/60">+ Week (5)</button>
            <button onClick={() => toast("Queue generation is next up.")} className="rounded-full border border-border bg-white px-3 py-1.5 text-[12px] font-semibold text-brand-ink/70 hover:bg-muted/60">+ Month (20)</button>
            <button onClick={() => toast("Draft generation is next up.")} className="rounded-full bg-brand-violet px-3 py-1.5 text-[12px] font-bold text-white">+ Single post</button>
          </div>
        </div>

        <div className="mt-6 flex flex-col items-center justify-center py-10 text-center">
          <span className="grid h-16 w-16 place-items-center rounded-full bg-brand-violetSoft text-brand-violet">
            <Bot className="h-7 w-7" />
          </span>
          <p className="mt-4 text-[14px] font-bold text-brand-ink">No AI posts in queue yet</p>
          <p className="mt-1 max-w-sm text-[12.5px] text-muted-foreground">
            Autopilot generates posts automatically at your scheduled cadence ({time} daily). Choose an option below to queue upcoming posts now.
          </p>
          <div className="mt-5 flex flex-wrap justify-center gap-2">
            <button onClick={() => toast("Draft generation is next up.")} className="rounded-full border border-brand-violet/40 bg-brand-violetSoft px-4 py-2.5 text-[12.5px] font-bold text-brand-violet">Next single post</button>
            <button onClick={() => toast("Queue generation is next up.")} className="rounded-full border border-brand-violet/40 bg-brand-violetSoft px-4 py-2.5 text-[12.5px] font-bold text-brand-violet">Queue this week (5)</button>
            <button onClick={() => toast("Queue generation is next up.")} className="rounded-full border border-brand-violet/40 bg-brand-violetSoft px-4 py-2.5 text-[12.5px] font-bold text-brand-violet">Queue this month (20)</button>
          </div>
        </div>
      </section>
    </div>
  );
}