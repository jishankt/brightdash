import { useState } from "react";
import { Sparkles, Gem, Zap, ArrowUp, MessageSquarePlus, Clock, History, Plus } from "lucide-react";
import { toast } from "sonner";

const SUGGESTIONS = [
  {
    icon: Sparkles,
    title: "Clear & on-brand",
    body: "Drafts tuned to your niche, audience and authoring tone.",
  },
  {
    icon: Gem,
    title: "Personalized ideas",
    body: "Themes and angles drawn from your content history.",
  },
  {
    icon: Zap,
    title: "Queue in one go",
    body: "Generate a single post, a week, or a full month at once.",
  },
];

const RECENT = [
  "Draft a contrarian take on agile for LinkedIn",
  "Queue a week of Pinterest pins about clean architecture",
  "Write a YouTube short script on bootstrapping a SaaS",
  "Generate 5 Instagram posts for engineering leaders",
];

export default function AiAutopilot() {
  const [prompt, setPrompt] = useState("");

  const send = (text) => {
    const value = (text ?? prompt).trim();
    if (!value) return;
    setPrompt("");
    toast("Draft generation is next up.");
  };

  return (
    <div className="mx-auto flex min-h-[78vh] w-full max-w-3xl flex-col items-center justify-center px-1">
      {/* Welcome hero */}
      <div className="rise text-center">
        <p className="font-body text-[13px] font-semibold uppercase tracking-[0.18em] text-brand-violet">
          Autopilot
        </p>
        <h1 className="mt-3 font-display text-[34px] font-extrabold leading-[1.05] tracking-tight text-brand-ink sm:text-[44px]">
          Welcome to{" "}
          <span className="inline-flex items-center rounded-2xl bg-brand-violet px-3 py-0.5 text-white">
            Autopilot
          </span>
        </h1>
        <p className="mx-auto mt-3 max-w-md text-[14px] text-muted-foreground">
          Your voice, a little more often. Ideas on demand, with you in the loop.
        </p>
      </div>

      {/* Prompt input */}
      <div className="mt-8 w-full">
        <div className="surface flex items-end gap-2 p-2.5">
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
            className="max-h-40 min-h-[44px] flex-1 resize-none bg-transparent px-3 py-2.5 text-[14.5px] text-foreground outline-none placeholder:text-muted-foreground/70"
          />
          <button
            onClick={() => send()}
            className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-brand-violet text-white shadow-[0_12px_24px_-14px_rgba(16,185,129,0.9)] transition-transform hover:-translate-y-0.5 disabled:opacity-40 disabled:hover:translate-y-0"
            disabled={!prompt.trim()}
            aria-label="Send prompt"
          >
            <ArrowUp className="h-5 w-5" strokeWidth={2.5} />
          </button>
        </div>
        <p className="mt-2.5 px-1 text-center text-[11.5px] text-muted-foreground">
          Press Enter to send · Shift + Enter for a new line
        </p>
      </div>

      {/* Feature tiles */}
      <div className="mt-10 grid w-full gap-3 sm:grid-cols-3">
        {SUGGESTIONS.map((s) => (
          <button
            key={s.title}
            onClick={() => send(`Give me ideas about ${s.title.toLowerCase()}`)}
            className="surface group flex flex-col items-start gap-2.5 p-4 text-left transition-colors hover:border-brand-violet/40 hover:bg-brand-mint/40"
          >
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-brand-violetSoft text-brand-violet">
              <s.icon className="h-5 w-5" strokeWidth={2.1} />
            </span>
            <span className="text-[13.5px] font-bold text-brand-ink">{s.title}</span>
            <span className="text-[12px] leading-relaxed text-muted-foreground">{s.body}</span>
          </button>
        ))}
      </div>

      {/* Recent prompts */}
      <div className="mt-12 w-full">
        <div className="mb-3 flex items-center justify-between">
          <div className="flex items-center gap-2 text-brand-ink/70">
            <Clock className="h-4 w-4 text-brand-violet" />
            <span className="text-[12.5px] font-bold uppercase tracking-wide">Recent prompts</span>
          </div>
          <button
            onClick={() => setPrompt("")}
            className="inline-flex items-center gap-1.5 rounded-full border border-border bg-white px-3 py-1.5 text-[12px] font-semibold text-brand-ink/70 transition-colors hover:bg-muted/60"
          >
            <Plus className="h-3.5 w-3.5" /> New prompt
          </button>
        </div>
        <div className="surface divide-y divide-border">
          {RECENT.map((r) => (
            <button
              key={r}
              onClick={() => send(r)}
              className="flex w-full items-center gap-3 px-4 py-3 text-left transition-colors hover:bg-muted/40"
            >
              <MessageSquarePlus className="h-4 w-4 shrink-0 text-muted-foreground" />
              <span className="truncate text-[13px] text-foreground">{r}</span>
              <History className="ml-auto h-4 w-4 shrink-0 text-muted-foreground/60" />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}