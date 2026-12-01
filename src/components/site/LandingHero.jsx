import { Link } from "@tanstack/react-router";
import { ArrowRight, Check, ShieldCheck, Sparkles, Clock, Wand2, Layers, TrendingUp, Star } from "lucide-react";

const PLATFORMS = ["LinkedIn", "Instagram", "Facebook", "YouTube", "Pinterest", "X", "TikTok"];
const STATS = [
  { value: "6", label: "channels, one queue" },
  { value: "9:00 AM", label: "auto best-time posting" },
  { value: "100%", label: "self-hosted & private" },
];

export default function LandingHero() {
  return (
    <section className="relative overflow-hidden">
      <div className="mx-auto max-w-[1280px] px-5 pt-14 sm:px-8 lg:pt-24">
        <div className="grid items-center gap-10 lg:grid-cols-[1.08fr_0.92fr] lg:gap-16">
          {/* Left: copy */}
          <div className="rise flex flex-col justify-center">
            <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-brand-violet/25 bg-brand-violetSoft/70 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-brand-violet">
              <Wand2 className="h-3 w-3" /> Your content. Your control.
            </span>
            <h1 className="mt-6 font-display text-[44px] font-extrabold leading-[1.02] tracking-tight text-brand-ink sm:text-[60px] lg:text-[72px]">
              A little less busy.
              <br />
              <span className="bg-gradient-to-r from-brand-violet via-brand-lagoon to-brand-indigo bg-clip-text text-transparent">A lot more social.</span>
            </h1>
            <p className="mt-6 max-w-lg text-[16px] leading-relaxed text-muted-foreground sm:text-[17px]">
              Write once. Publish to LinkedIn, Instagram, Facebook, YouTube and Pinterest on autopilot. Your voice, a little more often, with you in the loop.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                to="/overview"
                className="inline-flex items-center gap-2 rounded-full bg-brand-violet px-6 py-3.5 text-[15px] font-semibold text-white shadow-[0_20px_40px_-18px_rgba(16,185,129,0.95)] transition-transform hover:-translate-y-0.5"
              >
                Launch Studio <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href="#how"
                className="inline-flex items-center gap-2 rounded-full border border-border bg-card/70 px-6 py-3.5 text-[15px] font-semibold text-brand-ink backdrop-blur transition-colors hover:bg-muted"
              >
                Explore features ↓
              </a>
            </div>
            <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 text-[12.5px] text-muted-foreground">
              <span className="inline-flex items-center gap-1.5"><Check className="h-3.5 w-3.5 text-brand-green" /> Self-hosted</span>
              <span className="inline-flex items-center gap-1.5"><Check className="h-3.5 w-3.5 text-brand-green" /> Private</span>
              <span className="inline-flex items-center gap-1.5"><Check className="h-3.5 w-3.5 text-brand-green" /> API-native</span>
              <span className="inline-flex items-center gap-1.5 text-brand-ink/70"><Star className="h-3.5 w-3.5 text-brand-lemon" /> No intermediaries</span>
            </div>
          </div>

          {/* Right: floating mockup */}
          <div className="relative">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-8 -z-10 rounded-[2.4rem] opacity-70 blur-3xl"
              style={{ background: "radial-gradient(closest-side, rgba(16,185,129,0.22), rgba(16,185,129,0))" }}
            />
            <div className="surface rise relative overflow-hidden p-5 sm:p-6">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-mint px-2.5 py-1 text-[11px] font-semibold text-brand-green">
                  <span className="relative flex h-1.5 w-1.5">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-green opacity-70" />
                    <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-brand-green" />
                  </span>
                  All changes saved
                </span>
                <span className="text-[11px] font-medium text-muted-foreground">Studio composer</span>
              </div>
              <h3 className="mt-4 font-display text-[22px] font-extrabold tracking-tight text-brand-ink">One idea. Every channel.</h3>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {PLATFORMS.slice(0, 5).map((p) => (
                  <span key={p} className="rounded-full border border-border bg-muted px-2.5 py-1 text-[11px] font-medium text-brand-ink/70">{p}</span>
                ))}
              </div>
              <div className="mt-4 rounded-xl border border-border bg-brand-cream/60 p-4 text-[13.5px] leading-relaxed text-brand-ink/75">
                Your best work deserves to be seen. Build with intention. Share with consistency. Let the busywork take care of itself.
                <span className="mt-2 block font-medium text-brand-violet">#buildinpublic #saas #founders</span>
              </div>
              <div className="mt-4 flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-[12px] font-medium text-muted-foreground">
                  <Clock className="h-3.5 w-3.5" /> Today, 9:00 AM · Best time
                </span>
                <button className="inline-flex items-center gap-1.5 rounded-full bg-brand-violet px-3.5 py-2 text-[12.5px] font-semibold text-white shadow-[0_10px_22px_-12px_rgba(16,185,129,0.9)]">
                  Schedule post <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            {/* floating mini stat chips */}
            <div className="absolute -left-3 -bottom-4 hidden surface rise items-center gap-2 px-3 py-2 shadow-lg sm:flex">
              <span className="grid h-8 w-8 place-items-center rounded-lg bg-brand-violetSoft text-brand-violet"><TrendingUp className="h-4 w-4" /></span>
              <span className="leading-tight">
                <span className="block text-[12px] font-bold text-brand-ink">+38% reach</span>
                <span className="block text-[10.5px] text-muted-foreground">this week</span>
              </span>
            </div>
            <div className="absolute -right-3 top-8 hidden surface rise items-center gap-2 px-3 py-2 shadow-lg lg:flex">
              <span className="grid h-8 w-8 place-items-center rounded-lg bg-brand-lemonSoft text-brand-tangerine"><Layers className="h-4 w-4" /></span>
              <span className="leading-tight">
                <span className="block text-[12px] font-bold text-brand-ink">6 channels</span>
                <span className="block text-[10.5px] text-muted-foreground">one queue</span>
              </span>
            </div>
          </div>
        </div>

        {/* stats band */}
        <div className="mt-14 grid gap-4 sm:grid-cols-3">
          {STATS.map((s) => (
            <div key={s.label} className="surface flex items-center gap-4 px-5 py-4">
              <span className="font-display text-[26px] font-extrabold tracking-tight text-brand-violet">{s.value}</span>
              <span className="text-[13px] leading-snug text-muted-foreground">{s.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* platform marquee */}
      <div id="how" className="relative mt-16 border-y border-border bg-card/40 py-6 backdrop-blur">
        <div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-center gap-x-8 gap-y-3 px-5 sm:px-8">
          <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-muted-foreground/70">Publishes to</span>
          {PLATFORMS.map((p) => (
            <span key={p} className="text-[15px] font-bold tracking-tight text-brand-ink/55 transition-colors hover:text-brand-ink">{p}</span>
          ))}
        </div>
      </div>

      {/* trust bar */}
      <div className="mx-auto max-w-[1280px] px-5 py-10 sm:px-8">
        <div className="grid gap-3 rounded-2xl border border-border bg-card/50 p-5 backdrop-blur sm:grid-cols-2 lg:grid-cols-4">
          {[
            { icon: ShieldCheck, label: "Official platform APIs" },
            { icon: ShieldCheck, label: "100% self-hosted & private" },
            { icon: Sparkles, label: "Gemini + local Ollama" },
            { icon: Check, label: "High performance · Enterprise grade" },
          ].map((f) => (
            <div key={f.label} className="flex items-center gap-2.5 text-[13.5px] font-medium text-brand-ink/80">
              <span className="grid h-8 w-8 place-items-center rounded-lg bg-brand-mint text-brand-green">
                <f.icon className="h-4 w-4 shrink-0" />
              </span>
              {f.label}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}