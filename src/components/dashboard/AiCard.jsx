import { ArrowRight, Sparkles } from "lucide-react";
import { toast } from "sonner";

export default function AiCard() {
  return (
    <section className="relative overflow-hidden rounded-[22px] bg-brand-lemon/70 p-5 sm:p-6">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-white/50 blur-2xl"
      />
      <span className="relative inline-flex items-center gap-1.5 rounded-full bg-white/70 px-2.5 py-1 text-[10.5px] font-extrabold uppercase tracking-[0.12em] text-brand-ink/70">
        <Sparkles className="h-3 w-3" />
        A little help from AI
      </span>
      <h2 className="relative mt-3 font-display text-[20px] font-extrabold leading-tight tracking-tight text-brand-ink">
        Your next week,
        <br />
        one step ahead.
      </h2>
      <p className="relative mt-2 text-[12.5px] leading-relaxed text-brand-ink/60">
        Generate a campaign in your voice. Review every post before it goes out.
      </p>
      <button
        onClick={() => toast("AI autopilot is next up.")}
        className="relative mt-4 inline-flex items-center gap-1.5 text-[12.5px] font-bold text-brand-ink underline decoration-brand-ink/25 decoration-2 underline-offset-4 transition-colors hover:decoration-brand-ink"
      >
        Open AI autopilot
        <ArrowRight className="h-3.5 w-3.5" />
      </button>
    </section>
  );
}