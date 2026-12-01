import { Link } from "@tanstack/react-router";
import { ArrowRight, Check, Clock, Layers, TrendingUp, Star, Wand2 } from "lucide-react";

const GREEN = "#00c853";
const BLUE = "#5AA6DD";

const PLATFORMS = ["LinkedIn", "Instagram", "Facebook", "YouTube", "Pinterest", "X", "TikTok"];
const CHIPS = ["LinkedIn", "Instagram", "Facebook", "YouTube", "Pinterest"];
const STATS = [
  { value: "6", label: "channels, one queue" },
  { value: "9:00 AM", label: "auto best-time posting" },
  { value: "100%", label: "self-hosted & private" },
];

export default function LandingHero() {
  return (
    <section className="relative overflow-hidden">
      {/* soft ambient wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(50% 42% at 8% -4%, rgba(0,200,83,0.10) 0%, rgba(0,200,83,0) 60%), radial-gradient(46% 38% at 96% 2%, rgba(90,166,221,0.12) 0%, rgba(90,166,221,0) 60%)",
        }}
      />

      <div className="mx-auto max-w-[1280px] px-5 pt-16 sm:px-8 lg:pt-24">
        <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20">
          {/* Left: copy */}
          <div className="rise flex flex-col justify-center">
            <span
              className="inline-flex w-fit items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.16em]"
              style={{ background: "rgba(0,200,83,0.10)", color: GREEN }}
            >
              <Wand2 className="h-3 w-3" /> Your content. Your control.
            </span>

            <h1 className="mt-6 font-display text-[46px] font-extrabold leading-[1.02] tracking-tight text-[#1a1a1a] sm:text-[60px] lg:text-[72px]">
              A little less busy.
              <br />
              <span
                className="bg-clip-text text-transparent"
                style={{ backgroundImage: `linear-gradient(90deg, ${GREEN}, ${BLUE})` }}
              >
                A lot more social.
              </span>
            </h1>

            <p className="mt-6 max-w-lg text-[16px] leading-relaxed text-muted-foreground sm:text-[17px]">
              Write once. Publish to LinkedIn, Instagram, Facebook, YouTube and Pinterest on autopilot.
              Your voice, a little more often, with you in the loop.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                to="/overview"
                className="inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-[15px] font-semibold text-white transition-transform hover:-translate-y-0.5"
                style={{ background: GREEN, boxShadow: `0 20px 40px -18px ${GREEN}` }}
              >
                Launch Studio <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href="#features"
                className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-6 py-3.5 text-[15px] font-semibold text-[#1a1a1a] transition-colors hover:bg-muted"
              >
                Explore features ↓
              </a>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 text-[12.5px] text-muted-foreground">
              <span className="inline-flex items-center gap-1.5"><Check className="h-3.5 w-3.5" style={{ color: GREEN }} /> Self-hosted</span>
              <span className="inline-flex items-center gap-1.5"><Check className="h-3.5 w-3.5" style={{ color: GREEN }} /> Private</span>
              <span className="inline-flex items-center gap-1.5"><Check className="h-3.5 w-3.5" style={{ color: GREEN }} /> API-native</span>
              <span className="inline-flex items-center gap-1.5"><Star className="h-3.5 w-3.5" style={{ color: GREEN }} /> No intermediaries</span>
            </div>
          </div>

          {/* Right: dashboard preview card */}
          <div className="relative">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-10 -z-10 rounded-[2.6rem] opacity-80 blur-3xl"
              style={{ background: `radial-gradient(closest-side, rgba(0,200,83,0.18), rgba(0,200,83,0))` }}
            />

            <div className="rise relative overflow-hidden rounded-[1.75rem] border border-border bg-white p-6 shadow-[0_40px_90px_-50px_rgba(20,30,50,0.45)] sm:p-7">
              <div className="flex items-center justify-between">
                <span
                  className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-semibold"
                  style={{ background: "rgba(0,200,83,0.12)", color: GREEN }}
                >
                  <span className="relative flex h-1.5 w-1.5">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full opacity-70" style={{ background: GREEN }} />
                    <span className="relative inline-flex h-1.5 w-1.5 rounded-full" style={{ background: GREEN }} />
                  </span>
                  All changes saved
                </span>
                <span className="text-[11px] font-medium text-muted-foreground">Studio composer</span>
              </div>

              <h3 className="mt-5 font-display text-[24px] font-extrabold tracking-tight text-[#1a1a1a]">
                One idea. Every channel.
              </h3>

              <div className="mt-3 flex flex-wrap gap-2">
                {CHIPS.map((p) => (
                  <span
                    key={p}
                    className="rounded-full border border-border bg-muted/60 px-3 py-1.5 text-[11.5px] font-medium text-[#1a1a1a]/70"
                  >
                    {p}
                  </span>
                ))}
              </div>

              <div className="mt-4 rounded-2xl border border-border bg-[#fafafa] p-4 text-[13.5px] leading-relaxed text-[#1a1a1a]/75">
                Your best work deserves to be seen. Build with intention. Share with consistency. Let the busywork take care of itself.
                <span className="mt-2 block font-semibold" style={{ color: GREEN }}>
                  #buildinpublic #saas #founders
                </span>
              </div>

              <div className="mt-4 flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-[12px] font-medium text-muted-foreground">
                  <Clock className="h-3.5 w-3.5" /> Today, 9:00 AM · Best time
                </span>
                <button
                  className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-[12.5px] font-semibold text-white"
                  style={{ background: GREEN }}
                >
                  Schedule post <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            {/* floating mini stat chips */}
            <div className="absolute -left-4 bottom-6 hidden items-center gap-2.5 rounded-2xl border border-border bg-white px-3.5 py-2.5 shadow-[0_24px_50px_-30px_rgba(20,30,50,0.5)] sm:flex">
              <span
                className="grid h-9 w-9 place-items-center rounded-xl"
                style={{ background: "rgba(0,200,83,0.12)", color: GREEN }}
              >
                <TrendingUp className="h-4 w-4" />
              </span>
              <span className="leading-tight">
                <span className="block text-[12.5px] font-bold text-[#1a1a1a]">+38% reach</span>
                <span className="block text-[10.5px] text-muted-foreground">this week</span>
              </span>
            </div>
            <div className="absolute -right-4 top-10 hidden items-center gap-2.5 rounded-2xl border border-border bg-white px-3.5 py-2.5 shadow-[0_24px_50px_-30px_rgba(20,30,50,0.5)] lg:flex">
              <span
                className="grid h-9 w-9 place-items-center rounded-xl"
                style={{ background: "rgba(90,166,221,0.14)", color: BLUE }}
              >
                <Layers className="h-4 w-4" />
              </span>
              <span className="leading-tight">
                <span className="block text-[12.5px] font-bold text-[#1a1a1a]">6 channels</span>
                <span className="block text-[10.5px] text-muted-foreground">one queue</span>
              </span>
            </div>
          </div>
        </div>

        {/* stats band */}
        <div className="mt-16 grid gap-4 sm:grid-cols-3">
          {STATS.map((s) => (
            <div
              key={s.label}
              className="flex items-center gap-4 rounded-2xl border border-border bg-white px-5 py-5 shadow-[0_20px_50px_-40px_rgba(20,30,50,0.4)]"
            >
              <span className="font-display text-[30px] font-extrabold tracking-tight" style={{ color: GREEN }}>
                {s.value}
              </span>
              <span className="text-[13.5px] leading-snug text-muted-foreground">{s.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* platform marquee */}
      <div className="mt-16 border-y border-border bg-white/50 py-6">
        <div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-center gap-x-8 gap-y-3 px-5 sm:px-8">
          <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-muted-foreground/70">Publishes to</span>
          {PLATFORMS.map((p) => (
            <span key={p} className="text-[15px] font-bold tracking-tight text-[#1a1a1a]/55 transition-colors hover:text-[#1a1a1a]">
              {p}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}