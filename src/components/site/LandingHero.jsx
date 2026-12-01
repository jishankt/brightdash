import { Link } from "@tanstack/react-router";
import { ArrowRight, Check, ShieldCheck, Sparkles, Clock } from "lucide-react";

const PLATFORMS = ["LinkedIn", "Instagram", "Facebook", "YouTube", "Pinterest"];

export default function LandingHero() {
  return (
    <section className="mx-auto grid max-w-[1180px] gap-12 px-6 py-16 lg:grid-cols-2 lg:py-24">
      <div className="flex flex-col justify-center">
        <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-brand-violet/25 bg-brand-violetSoft px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-brand-violet">
          Your content. Your control.
        </span>
        <h1 className="mt-6 font-display text-[44px] font-extrabold leading-[1.04] tracking-tight text-brand-ink lg:text-[56px]">
          A little less busy. <br />A lot more social.
        </h1>
        <p className="mt-5 max-w-md text-[16px] leading-relaxed text-muted-foreground">
          Write once. Publish to LinkedIn, Instagram, Facebook, YouTube and Pinterest on autopilot.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <Link
            to="/overview"
            className="inline-flex items-center gap-2 rounded-full bg-brand-violet px-5 py-3 text-[14px] font-semibold text-white hover:bg-brand-violet/90"
          >
            Launch Studio <ArrowRight className="h-4 w-4" />
          </Link>
          <a
            href="#how"
            className="inline-flex items-center gap-2 rounded-full border border-border bg-white px-5 py-3 text-[14px] font-semibold text-brand-ink hover:bg-muted"
          >
            Explore features ↓
          </a>
        </div>
        <p className="mt-4 text-[12px] text-muted-foreground">Self-hosted, private and API-native. No intermediaries.</p>
      </div>

      <div className="relative">
        <div className="surface rise p-5">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-mint px-2.5 py-1 text-[11px] font-semibold text-brand-green">
              <span className="h-1.5 w-1.5 rounded-full bg-brand-green" /> All changes saved
            </span>
            <span className="text-[11px] font-medium text-muted-foreground">Studio composer</span>
          </div>
          <h3 className="mt-4 font-display text-[20px] font-extrabold tracking-tight text-brand-ink">One idea. Every channel.</h3>
          <div className="mt-3 flex flex-wrap gap-1.5">
            {PLATFORMS.map((p) => (
              <span key={p} className="rounded-full border border-border bg-muted px-2.5 py-1 text-[11px] font-medium text-brand-ink/70">{p}</span>
            ))}
          </div>
          <div className="mt-4 rounded-xl border border-border bg-brand-cream/60 p-4 text-[13px] leading-relaxed text-brand-ink/75">
            Your best work deserves to be seen. Build with intention. Share with consistency. Let the busywork take care of itself.
            <span className="mt-2 block font-medium text-brand-violet">#buildinpublic #saas #founders</span>
          </div>
          <div className="mt-4 flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 text-[12px] font-medium text-muted-foreground">
              <Clock className="h-3.5 w-3.5" /> Today, 9:00 AM · Best time
            </span>
            <button className="inline-flex items-center gap-1.5 rounded-full bg-brand-violet px-3.5 py-2 text-[12.5px] font-semibold text-white">
              Schedule post <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
        <div className="pointer-events-none absolute -right-6 -top-6 hidden h-24 w-24 rounded-full bg-brand-blush/60 blur-2xl lg:block" />
      </div>

      <div id="how" className="col-span-full mt-4 grid gap-3 border-y border-border py-5 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { icon: ShieldCheck, label: "Official platform APIs" },
          { icon: ShieldCheck, label: "100% self-hosted & private" },
          { icon: Sparkles, label: "Gemini + local Ollama" },
          { icon: Check, label: "High performance · Enterprise grade" },
        ].map((f) => (
          <div key={f.label} className="flex items-center gap-2.5 text-[13.5px] font-medium text-brand-ink/80">
            <f.icon className="h-4 w-4 shrink-0 text-brand-green" /> {f.label}
          </div>
        ))}
      </div>
    </section>
  );
}