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
  Brain,
  Cpu,
  Layers,
  Globe,
  SlidersHorizontal,
  Send,
} from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import { targetChannels, schedulerQueues } from "@/lib/dashboardData";

const SUGGESTIONS = [
  { icon: Sparkles, title: "Clear & on-brand", body: "Drafts tuned to your niche, audience and authoring tone." },
  { icon: Gem, title: "Personalized ideas", body: "Themes and angles drawn from your content history." },
  { icon: Zap, title: "Queue in one go", body: "Generate a single post, a week, or a full month at once." },
];

const CAPABILITIES = [
  { icon: Brain, label: "Voice-aware drafts" },
  { icon: Globe, label: "Multi-channel" },
  { icon: Layers, label: "Batch scheduling" },
  { icon: Cpu, label: "On-brand AI" },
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
    <div className="mx-auto w-full max-w-6xl px-5 pb-28">
      {/* AI studio hero */}
      <div className="rise relative flex flex-col items-center pt-16 text-center">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-16 left-1/2 -z-10 h-72 w-[40rem] -translate-x-1/2 opacity-80 blur-3xl"
          style={{
            background:
              "radial-gradient(closest-side, rgba(16,185,129,0.28), transparent 70%), radial-gradient(closest-side at 70% 40%, rgba(99,102,241,0.22), transparent 70%)",
          }}
        />
        <div className="relative">
          <span
            aria-hidden="true"
            className="breathe absolute -inset-5 -z-10 rounded-full opacity-80 blur-2xl"
            style={{ background: "radial-gradient(closest-side, rgba(16,185,129,0.4), rgba(16,185,129,0))" }}
          />
          <div className="relative grid h-[4.5rem] w-[4.5rem] place-items-center rounded-[1.75rem] bg-gradient-to-br from-brand-violet via-brand-lagoon to-brand-indigo text-white shadow-[0_26px_52px_-18px_rgba(16,185,129,0.8)]">
            <span className="absolute inset-0 rounded-[1.75rem] ring-1 ring-white/30" />
            <Bot className="h-10 w-10" strokeWidth={2.1} />
          </div>
        </div>
        <div className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-brand-violet/25 bg-brand-mint/50 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-brand-green">
          <Sparkles className="h-3.5 w-3.5" /> Autonomous AI Studio
        </div>
        <h1 className="mt-4 font-display text-[30px] font-extrabold leading-[1.05] tracking-tight text-brand-ink sm:text-[44px]">
          Your{" "}
          <span className="bg-gradient-to-r from-brand-violet via-brand-lagoon to-brand-indigo bg-clip-text text-transparent">
            always-on
          </span>{" "}
          content autopilot
        </h1>
        <p className="mt-3 max-w-xl text-[15px] text-muted-foreground">
          Describe an idea and Autopilot drafts, schedules and queues it in your voice across every channel.
        </p>
        <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
          {CAPABILITIES.map((c) => (
            <span
              key={c.label}
              className="inline-flex items-center gap-1.5 rounded-full border border-border bg-white/80 px-3 py-1.5 text-[12px] font-semibold text-brand-ink/75 shadow-sm backdrop-blur"
            >
              <c.icon className="h-3.5 w-3.5 text-brand-violet" />
              {c.label}
            </span>
          ))}
        </div>
      </div>

      {/* Composer */}
      <div className="mt-12 rise">
        <div className="relative rounded-[2rem] border border-border bg-white/90 p-3 shadow-[0_28px_70px_-34px_rgba(16,185,129,0.45)] backdrop-blur-xl transition-shadow focus-within:border-brand-violet/50 focus-within:shadow-[0_32px_80px_-32px_rgba(16,185,129,0.6)]">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 rounded-[1.9rem] opacity-60"
            style={{
              background:
                "linear-gradient(135deg, rgba(16,185,129,0.06), rgba(99,102,241,0.06) 60%, transparent)",
            }}
          />
          <div className="flex items-center gap-2 px-2 pb-1.5 pt-1">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-brand-violet to-brand-lagoon px-3 py-1 text-[12px] font-bold text-white shadow-[0_8px_18px_-10px_rgba(16,185,129,0.9)]">
              <Sparkles className="h-3.5 w-3.5" /> Octopus Autopilot
              <ChevronDown className="h-3.5 w-3.5 opacity-80" />
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-white px-2.5 py-1 text-[12px] font-bold text-brand-ink/70">
              <SlidersHorizontal className="h-3.5 w-3.5 text-brand-violet" /> Capabilities
            </span>
            <span className="ml-auto inline-flex items-center gap-1.5 rounded-full border border-border px-2.5 py-1 text-[12px] font-bold text-brand-ink/70">
              <Wand2 className="h-3.5 w-3.5 text-brand-indigo" /> GPT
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
              placeholder="Ask AI Autopilot: e.g. Draft a week of LinkedIn posts about engineering culture"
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
              className="inline-flex h-10 shrink-0 items-center gap-1.5 rounded-xl bg-gradient-to-br from-brand-violet to-brand-lagoon px-3.5 text-white shadow-[0_14px_28px_-12px_rgba(16,185,129,0.95)] transition-transform hover:-translate-y-0.5 disabled:opacity-40 disabled:hover:translate-y-0"
              disabled={!prompt.trim()}
              aria-label="Send prompt"
            >
              <span className="text-[13px] font-bold">Generate</span>
              <ArrowUp className="h-4.5 w-4.5" strokeWidth={2.6} />
            </button>
          </div>
        </div>
        <div className="mt-2.5 flex items-center justify-center gap-1.5 px-1 text-[11.5px] text-muted-foreground">
          <span className="h-1.5 w-1.5 rounded-full bg-brand-green" />
          Press Enter to generate · Shift + Enter for a new line
        </div>
      </div>

      {/* Starter cards */}
      <div className="mt-12 grid gap-5 sm:grid-cols-3">
        {SUGGESTIONS.map((s) => (
          <button
            key={s.title}
            onClick={() => send(`Give me ideas about ${s.title.toLowerCase()}`)}
            className="group relative flex flex-col items-start gap-2.5 overflow-hidden rounded-3xl border border-border bg-white p-5 text-left shadow-[0_18px_44px_-30px_rgba(16,185,129,0.45)] transition-all hover:-translate-y-0.5 hover:border-brand-violet/40 hover:shadow-[0_22px_46px_-30px_rgba(16,185,129,0.6)]"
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
      <div className="mt-12">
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
        <div className="overflow-hidden rounded-3xl border border-border bg-white shadow-[0_14px_34px_-26px_rgba(16,185,129,0.3)] divide-y divide-border">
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

      <div className="my-14 h-px bg-gradient-to-r from-transparent via-border to-transparent" />

      {/* Studio settings header */}
      <div className="flex items-center gap-3">
        <span className="relative grid h-11 w-11 place-items-center rounded-3xl bg-gradient-to-br from-brand-violet to-brand-indigo text-white shadow-[0_16px_30px_-14px_rgba(99,102,241,0.7)]">
          <span className="absolute inset-0 rounded-3xl ring-1 ring-white/25" />
          <SlidersHorizontal className="h-5 w-5" strokeWidth={2.1} />
        </span>
        <div>
          <h2 className="font-display text-[20px] font-extrabold tracking-tight text-brand-ink">Studio settings</h2>
          <p className="text-[12.5px] text-muted-foreground">Shape your voice, themes and publishing cadence.</p>
        </div>
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-3">
        {/* Configuration card */}
        <section className="relative overflow-hidden rounded-3xl border border-border bg-white p-6 shadow-[0_30px_70px_-40px_rgba(16,185,129,0.30)]">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-brand-violet/10 blur-2xl"
          />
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
                          ? "border-transparent bg-gradient-to-r from-brand-violet to-brand-lagoon text-white shadow-[0_8px_18px_-12px_rgba(16,185,129,0.9)]"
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
              className="inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-gradient-to-r from-brand-violet to-brand-lagoon px-4 py-2.5 text-[12.5px] font-bold text-white shadow-[0_12px_24px_-14px_rgba(16,185,129,0.9)] transition-transform hover:-translate-y-0.5"
            >
              <Save className="h-3.5 w-3.5" /> Save settings
            </button>
          </div>
        </section>

        {/* Authoring tone */}
        <section className="relative overflow-hidden rounded-3xl border border-border bg-white p-6 shadow-[0_30px_70px_-40px_rgba(16,185,129,0.30)] lg:col-span-2">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -left-10 -top-10 h-28 w-28 rounded-full bg-brand-indigo/10 blur-2xl"
          />
          <div className="flex items-center gap-2">
            <span className="grid h-7 w-7 place-items-center rounded-lg bg-brand-violetSoft text-brand-violet">
              <Sparkles className="h-4 w-4" />
            </span>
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
                    "flex items-start gap-3 rounded-3xl border p-3.5 text-left transition-colors",
                    active
                      ? "border-brand-violet bg-brand-violetSoft/60 ring-2 ring-brand-violet/20"
                      : "border-border bg-white hover:bg-muted/50"
                  )}
                >
                  <span
                    className={cn(
                      "mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full",
                      active
                        ? "bg-gradient-to-br from-brand-violet to-brand-lagoon text-white"
                        : "bg-muted text-muted-foreground"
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
              className="inline-flex items-center justify-center gap-1.5 rounded-full border border-brand-violet/40 bg-brand-violetSoft px-4 py-2.5 text-[12.5px] font-bold text-brand-violet transition-colors hover:bg-brand-mint/50"
            >
              <Sparkles className="h-3.5 w-3.5" /> Next single post
            </button>
            <button
              onClick={() => toast("Queue generation is next up.")}
              className="inline-flex items-center justify-center gap-1.5 rounded-full border border-brand-violet/40 bg-brand-violetSoft px-4 py-2.5 text-[12.5px] font-bold text-brand-violet transition-colors hover:bg-brand-mint/50"
            >
              <Sparkles className="h-3.5 w-3.5" /> Queue week (5 posts)
            </button>
            <button
              onClick={() => toast("Queue generation is next up.")}
              className="inline-flex items-center justify-center gap-1.5 rounded-full border border-brand-violet/40 bg-brand-violetSoft px-4 py-2.5 text-[12.5px] font-bold text-brand-violet transition-colors hover:bg-brand-mint/50"
            >
              <Sparkles className="h-3.5 w-3.5" /> Queue month (20 posts)
            </button>
          </div>
        </section>

        {/* Campaign builder */}
        <section className="relative overflow-hidden rounded-3xl border border-border bg-white p-6 shadow-[0_30px_70px_-40px_rgba(16,185,129,0.30)] lg:col-span-3">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -right-12 top-0 h-32 w-32 rounded-full bg-brand-lagoon/10 blur-2xl"
          />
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
                    ? "border-transparent bg-gradient-to-r from-brand-violet to-brand-lagoon text-white shadow-[0_8px_18px_-12px_rgba(16,185,129,0.9)]"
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
                className="inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-gradient-to-r from-brand-violet to-brand-lagoon px-4 py-2.5 text-[12.5px] font-bold text-white shadow-[0_12px_24px_-14px_rgba(16,185,129,0.9)] transition-transform hover:-translate-y-0.5"
              >
                <Rocket className="h-3.5 w-3.5" /> Generate campaign
              </button>
            </div>
          </div>
        </section>

        {/* Autopilot queue */}
        <section className="relative overflow-hidden rounded-3xl border border-border bg-white p-6 shadow-[0_30px_70px_-40px_rgba(16,185,129,0.30)] lg:col-span-3">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -left-12 bottom-0 h-28 w-28 rounded-full bg-brand-violet/10 blur-2xl"
          />
          <div className="flex items-center gap-2">
            <span className="grid h-7 w-7 place-items-center rounded-lg bg-brand-violetSoft text-brand-violet">
              <Calendar className="h-4 w-4" />
            </span>
            <h3 className="font-display text-[15px] font-extrabold tracking-tight text-brand-ink">Autopilot queue</h3>
          </div>
          <p className="mt-1 text-[12.5px] text-muted-foreground">Scheduled drafts waiting to go live across channels.</p>
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {schedulerQueues.map((q) => {
              const ch = targetChannels.find((c) => c.key === q.key);
              return (
                <div
                  key={q.key}
                  className="group rounded-3xl border border-border bg-white p-3.5 transition-all hover:-translate-y-0.5 hover:border-brand-violet/30 hover:shadow-[0_16px_34px_-24px_rgba(16,185,129,0.5)]"
                >
                  <div className="flex items-center gap-2.5">
                    <span
                      className="grid h-8 w-8 place-items-center rounded-lg text-[11px] font-bold text-white shadow-sm"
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