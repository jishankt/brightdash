import { useState } from "react";
import {
  Sparkles,
  Gem,
  Zap,
  ArrowUp,
  MessageSquarePlus,
  Clock,
  History,
  Plus,
  Check,
  Bot,
  CalendarRange,
  Save,
  Calendar,
  Rocket,
  Paperclip,
  Mic,
  ArrowRight,
  Wand2,
  ChevronDown,
  SquareSlash,
} from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import { targetChannels, schedulerQueues } from "@/lib/dashboardData";

const SUGGESTIONS = [
  { icon: Sparkles, title: "Clear & on-brand", body: "Drafts tuned to your niche, audience and authoring tone." },
  { icon: Gem, title: "Personalized ideas", body: "Themes and angles drawn from your content history." },
  { icon: Zap, title: "Queue in one go", body: "Generate a single post, a week, or a full month at once." },
];

const RECENT = [
  "Draft a contrarian take on agile for LinkedIn",
  "Queue a week of Pinterest pins about clean architecture",
  "Write a YouTube short script on bootstrapping a SaaS",
  "Generate 5 Instagram posts for engineering leaders",
];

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

const CADENCES = ["Every day (7 days/week)", "Weekdays only (5 days/week)", "3 posts per week", "Twice weekly"];

export default function AiAutopilot() {
  const [prompt, setPrompt] = useState("");
  const [niche, setNiche] = useState(THEMES[4]);
  const [themes, setThemes] = useState([THEMES[0], THEMES[1]]);
  const [audience, setAudience] = useState("Software engineers, tech founders, and engineering leaders");
  const [time, setTime] = useState("09:00");
  const [cadence, setCadence] = useState(CADENCES[0]);
  const [tone, setTone] = useState("thought");
  const [range, setRange] = useState("Next 7 Days");

  const toggleTheme = (t) =>
    setThemes((prev) => (prev.includes(t) ? prev.filter((x) => x !== t) : [...prev, t]));

  const send = (text) => {
    const value = (text ?? prompt).trim();
    if (!value) return;
    setPrompt("");
    toast("Draft generation is next up.");
  };

  return (
    <div className="mx-auto max-w-3xl px-1 pb-20">
      {/* AI orb hero */}
      <div className="rise flex flex-col items-center pt-10 text-center">
        <div className="relative">
          <div
            aria-hidden="true"
            className="breathe pointer-events-none absolute -inset-6 -z-10 rounded-full opacity-70 blur-2xl"
            style={{ background: "radial-gradient(closest-side, rgba(16,185,129,0.30), rgba(16,185,129,0))" }}
          />
          <div className="grid h-16 w-16 place-items-center rounded-[1.4rem] bg-gradient-to-br from-brand-violet via-brand-lagoon to-brand-indigo text-white shadow-[0_22px_44px_-16px_rgba(16,185,129,0.7)]">
            <Bot className="h-8 w-8" strokeWidth={2.1} />
          </div>
        </div>
        <h1 className="mt-5 font-display text-[28px] font-extrabold tracking-tight text-brand-ink sm:text-[34px]">
          What should we publish today?
        </h1>
        <p className="mt-2 max-w-md text-[14px] text-muted-foreground">
          Describe an idea and Autopilot drafts, schedules and queues it in your voice across every channel.
        </p>
      </div>

      {/* Composer */}
      <div className="mt-8 rise">
        <div className="rounded-[1.75rem] border border-border bg-white p-2.5 shadow-[0_24px_60px_-32px_rgba(16,185,129,0.35)] transition-shadow focus-within:border-brand-violet/50 focus-within:shadow-[0_28px_70px_-30px_rgba(16,185,129,0.55)]">
          <div className="flex items-center gap-2 px-2 pb-1.5 pt-1">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-mint/60 px-2.5 py-1 text-[12px] font-bold text-brand-green">
              <Sparkles className="h-3.5 w-3.5" /> Octopus Autopilot
              <ChevronDown className="h-3.5 w-3.5 opacity-60" />
            </span>
            <span className="ml-auto inline-flex items-center gap-1.5 rounded-full border border-border px-2.5 py-1 text-[12px] font-bold text-brand-ink/70">
              <Wand2 className="h-3.5 w-3.5 text-brand-violet" /> GPT
            </span>
          </div>
          <div className="flex items-end gap-2">
            <button
              onClick={() => toast("Attachments are next up.")}
              className="grid h-10 w-10 shrink-0 place-items-center rounded-xl text-muted-foreground transition-colors hover:bg-muted/60 hover:text-brand-ink"
              aria-label="Attach"
            >
              <Paperclip className="h-[18px] w-[18px]" strokeWidth={2.1} />
            </button>
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  send();
                }
              }}
              rows={1}
              placeholder="Example: Draft a week of LinkedIn posts about engineering culture"
              className="max-h-40 min-h-[44px] flex-1 resize-none bg-transparent px-2 py-2.5 text-[14.5px] text-foreground outline-none placeholder:text-muted-foreground/70"
            />
            <button
              onClick={() => toast("Voice input is next up.")}
              className="grid h-10 w-10 shrink-0 place-items-center rounded-xl text-muted-foreground transition-colors hover:bg-muted/60 hover:text-brand-ink"
              aria-label="Voice input"
            >
              <Mic className="h-[18px] w-[18px]" strokeWidth={2.1} />
            </button>
            <button
              onClick={() => send()}
              className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-brand-violet to-brand-lagoon text-white shadow-[0_14px_28px_-12px_rgba(16,185,129,0.95)] transition-transform hover:-translate-y-0.5 disabled:opacity-40 disabled:hover:translate-y-0"
              disabled={!prompt.trim()}
              aria-label="Send prompt"
            >
              <ArrowUp className="h-5 w-5" strokeWidth={2.5} />
            </button>
          </div>
        </div>
        <div className="mt-2.5 flex items-center justify-center gap-1.5 px-1 text-[11.5px] text-muted-foreground">
          <span className="h-1.5 w-1.5 rounded-full bg-brand-green" />
          Press Enter to send · Shift + Enter for a new line
        </div>
      </div>

      {/* Starter cards */}
      <div className="mt-8 grid gap-3 sm:grid-cols-3">
        {SUGGESTIONS.map((s) => (
          <button
            key={s.title}
            onClick={() => send(`Give me ideas about ${s.title.toLowerCase()}`)}
            className="group relative flex flex-col items-start gap-2.5 overflow-hidden rounded-2xl border border-border bg-white p-4 text-left shadow-[0_14px_34px_-26px_rgba(16,185,129,0.4)] transition-all hover:-translate-y-0.5 hover:border-brand-violet/40 hover:shadow-[0_22px_46px_-30px_rgba(16,185,129,0.55)]"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full bg-brand-violet/10 opacity-0 blur-2xl transition-opacity group-hover:opacity-100"
            />
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-brand-violetSoft to-brand-mint text-brand-violet">
              <s.icon className="h-5 w-5" strokeWidth={2.1} />
            </span>
            <span className="flex w-full items-center justify-between">
              <span className="text-[13.5px] font-bold text-brand-ink">{s.title}</span>
              <ArrowRight className="h-4 w-4 text-brand-violet/0 transition-colors group-hover:text-brand-violet" />
            </span>
            <span className="text-[12px] leading-relaxed text-muted-foreground">{s.body}</span>
          </button>
        ))}
      </div>

      {/* Recent prompts */}
      <div className="mt-8">
        <div className="mb-3 flex items-center justify-between">
          <div className="flex items-center gap-2 text-brand-ink/70">
            <Clock className="h-4 w-4 text-brand-violet" />
            <span className="text-[12.5px] font-bold uppercase tracking-wide">Recent prompts</span>
          </div>
          <button
            onClick={() => setPrompt("")}
            className="inline-flex items-center gap-1.5 rounded-full border border-border bg-white px-3 py-1.5 text-[12px] font-semibold text-brand-ink/70 transition-colors hover:border-brand-violet/40 hover:bg-brand-mint/40 hover:text-brand-violet"
          >
            <Plus className="h-3.5 w-3.5" /> New prompt
          </button>
        </div>
        <div className="overflow-hidden rounded-2xl border border-border bg-white divide-y divide-border shadow-[0_14px_34px_-26px_rgba(16,185,129,0.3)]">
          {RECENT.map((r) => (
            <button
              key={r}
              onClick={() => send(r)}
              className="group flex w-full items-center gap-3 px-4 py-3 text-left transition-colors hover:bg-brand-mint/30"
            >
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-brand-violetSoft text-brand-violet">
                <MessageSquarePlus className="h-4 w-4" />
              </span>
              <span className="truncate text-[13px] text-foreground">{r}</span>
              <History className="ml-auto h-4 w-4 shrink-0 text-muted-foreground/50 transition-colors group-hover:text-brand-violet" />
            </button>
          ))}
        </div>
      </div>

      <div className="my-10 h-px bg-border" />

      {/* Settings header */}
      <div className="flex items-center gap-3">
        <span className="grid h-10 w-10 place-items-center rounded-2xl bg-gradient-to-br from-brand-violet to-brand-lagoon text-white shadow-[0_14px_28px_-14px_rgba(16,185,129,0.8)]">
          <Sparkles className="h-5 w-5" strokeWidth={2.1} />
        </span>
        <div>
          <h2 className="font-display text-[20px] font-extrabold tracking-tight text-brand-ink">Autopilot settings</h2>
          <p className="text-[12.5px] text-muted-foreground">Shape your voice, themes and publishing cadence.</p>
        </div>
      </div>

      <div className="mt-5 grid gap-4 lg:grid-cols-3">
        {/* Configuration card */}
        <section className="rounded-2xl border border-border bg-white p-5 shadow-[0_18px_40px_-30px_rgba(16,185,129,0.25)]">
          <div className="flex items-center justify-between">
            <h3 className="font-display text-[15px] font-extrabold tracking-tight text-brand-ink">
              Autopilot configuration
            </h3>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-mint px-2.5 py-1 text-[11px] font-bold text-brand-green">
              <Check className="h-3 w-3" /> Autopilot active
            </span>
          </div>

          <div className="mt-4 space-y-4">
            <div>
              <label className="field-label">Target niche</label>
              <textarea
                value={niche}
                onChange={(e) => setNiche(e.target.value)}
                rows={2}
                className="field mt-1.5 resize-none"
              />
            </div>

            <div>
              <label className="field-label">Themes</label>
              <div className="mt-1.5 flex flex-wrap gap-2">
                {THEMES.slice(0, 4).map((t) => {
                  const active = themes.includes(t);
                  return (
                    <button
                      key={t}
                      onClick={() => toggleTheme(t)}
                      className={cn(
                        "rounded-full border px-3 py-1.5 text-[12px] font-semibold transition-colors",
                        active
                          ? "border-brand-violet bg-brand-violet text-white"
                          : "border-border bg-white text-brand-ink/70 hover:bg-muted/60"
                      )}
                    >
                      {t}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label className="field-label">Target audience</label>
              <input
                value={audience}
                onChange={(e) => setAudience(e.target.value)}
                className="field mt-1.5"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="field-label">Daily scheduled time</label>
                <input
                  type="time"
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                  className="field mt-1.5"
                />
              </div>
              <div>
                <label className="field-label">Cadence</label>
                <select
                  value={cadence}
                  onChange={(e) => setCadence(e.target.value)}
                  className="field mt-1.5"
                >
                  {CADENCES.map((c) => (
                    <option key={c}>{c}</option>
                  ))}
                </select>
              </div>
            </div>

            <button
              onClick={() => toast("Settings saved.")}
              className="inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-brand-violet px-4 py-2.5 text-[12.5px] font-bold text-white shadow-[0_12px_24px_-14px_rgba(16,185,129,0.9)] transition-transform hover:-translate-y-0.5"
            >
              <Save className="h-3.5 w-3.5" /> Save settings
            </button>
          </div>
        </section>

        {/* Authoring tone */}
        <section className="rounded-2xl border border-border bg-white p-5 shadow-[0_18px_40px_-30px_rgba(16,185,129,0.25)] lg:col-span-2">
          <div className="flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-brand-violet" />
            <h3 className="font-display text-[15px] font-extrabold tracking-tight text-brand-ink">Authoring tone</h3>
          </div>
          <p className="mt-1 text-[12.5px] text-muted-foreground">
            Pick the voice autopilot writes in. You can switch it any time.
          </p>
          <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
            {TONES.map((t) => {
              const active = tone === t.key;
              return (
                <button
                  key={t.key}
                  onClick={() => setTone(t.key)}
                  className={cn(
                    "flex items-start gap-3 rounded-2xl border p-3.5 text-left transition-colors",
                    active
                      ? "border-brand-violet bg-brand-violetSoft/60 ring-2 ring-brand-violet/20"
                      : "border-border bg-white hover:bg-muted/50"
                  )}
                >
                  <span
                    className={cn(
                      "mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full",
                      active ? "bg-brand-violet text-white" : "bg-muted text-muted-foreground"
                    )}
                  >
                    {active ? <Check className="h-3 w-3" /> : <Bot className="h-3 w-3" />}
                  </span>
                  <span>
                    <p className={cn("text-[13.5px] font-bold", active ? "text-brand-violet" : "text-brand-ink")}>
                      {t.name}
                    </p>
                    <p className="text-[12px] leading-relaxed text-muted-foreground">{t.desc}</p>
                  </span>
                </button>
              );
            })}
          </div>

          <div className="mt-5 flex flex-wrap gap-2">
            <button
              onClick={() => toast("Draft generation is next up.")}
              className="inline-flex items-center justify-center gap-1.5 rounded-full border border-brand-violet/40 bg-brand-violetSoft px-4 py-2.5 text-[12.5px] font-bold text-brand-violet"
            >
              <Sparkles className="h-3.5 w-3.5" /> Next single post
            </button>
            <button
              onClick={() => toast("Queue generation is next up.")}
              className="inline-flex items-center justify-center gap-1.5 rounded-full border border-brand-violet/40 bg-brand-violetSoft px-4 py-2.5 text-[12.5px] font-bold text-brand-violet"
            >
              <Sparkles className="h-3.5 w-3.5" /> Queue week (5 posts)
            </button>
            <button
              onClick={() => toast("Queue generation is next up.")}
              className="inline-flex items-center justify-center gap-1.5 rounded-full border border-brand-violet/40 bg-brand-violetSoft px-4 py-2.5 text-[12.5px] font-bold text-brand-violet"
            >
              <Sparkles className="h-3.5 w-3.5" /> Queue month (20 posts)
            </button>
          </div>
        </section>

        {/* Campaign builder */}
        <section className="rounded-2xl border border-border bg-white p-5 shadow-[0_18px_40px_-30px_rgba(16,185,129,0.25)] lg:col-span-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-mint px-2.5 py-1 text-[11px] font-bold text-brand-green">
              <CalendarRange className="h-3 w-3" /> Campaign builder
            </span>
            <h3 className="font-display text-[15px] font-extrabold tracking-tight text-brand-ink">
              Custom date range campaign scheduler
            </h3>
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
                  range === p
                    ? "border-brand-violet bg-brand-violet text-white"
                    : "border-border bg-white text-brand-ink/70 hover:bg-muted/60"
                )}
              >
                {p}
              </button>
            ))}
          </div>

          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <label className="field-label">Starting date</label>
              <input type="date" defaultValue="2026-12-02" className="field mt-1.5" />
            </div>
            <div>
              <label className="field-label">Ending date</label>
              <input type="date" defaultValue="2026-12-08" className="field mt-1.5" />
            </div>
            <div>
              <label className="field-label">Publish time</label>
              <input type="time" defaultValue="09:00" className="field mt-1.5" />
            </div>
            <div className="flex items-end">
              <button
                onClick={() => toast("Campaign generation is next up.")}
                className="inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-brand-violet px-4 py-2.5 text-[12.5px] font-bold text-white shadow-[0_12px_24px_-14px_rgba(16,185,129,0.9)] transition-transform hover:-translate-y-0.5"
              >
                <Rocket className="h-3.5 w-3.5" /> Generate campaign
              </button>
            </div>
          </div>
        </section>

        {/* Autopilot queue */}
        <section className="rounded-2xl border border-border bg-white p-5 shadow-[0_18px_40px_-30px_rgba(16,185,129,0.25)] lg:col-span-3">
          <div className="flex items-center gap-2">
            <Calendar className="h-4 w-4 text-brand-violet" />
            <h3 className="font-display text-[15px] font-extrabold tracking-tight text-brand-ink">Autopilot queue</h3>
          </div>
          <p className="mt-1 text-[12.5px] text-muted-foreground">Scheduled drafts waiting to go live across channels.</p>
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {schedulerQueues.map((q) => {
              const ch = targetChannels.find((c) => c.key === q.key);
              return (
                <div key={q.key} className="rounded-2xl border border-border bg-white p-3.5">
                  <div className="flex items-center gap-2.5">
                    <span
                      className="grid h-8 w-8 place-items-center rounded-lg text-[11px] font-bold text-white"
                      style={{ background: q.color }}
                    >
                      {(ch?.name ?? q.name).slice(0, 2).toUpperCase()}
                    </span>
                    <span className="min-w-0">
                      <span className="block truncate text-[13px] font-bold text-brand-ink">{ch?.name ?? q.name}</span>
                      <span className="block text-[11px] text-muted-foreground">{q.count} queued</span>
                    </span>
                    <span
                      className={cn(
                        "ml-auto rounded-full px-2 py-0.5 text-[10.5px] font-bold",
                        q.count > 0 ? "bg-brand-lemonSoft text-brand-tangerine" : "bg-brand-mint text-brand-green"
                      )}
                    >
                      {q.count > 0 ? "Scheduled" : "Clear"}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}