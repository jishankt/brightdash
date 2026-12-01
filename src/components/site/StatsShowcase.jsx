import { TrendingUp, Smile, Clock, Sparkles, BarChart3, Users, ShieldCheck, Layers } from "lucide-react";

const GREEN = "#00c853";
const BLUE = "#5AA6DD";

const STATS = [
  { icon: TrendingUp, value: "10×", label: "Faster scheduling" },
  { icon: Smile, value: "98%", label: "Satisfaction rate" },
  { icon: Clock, value: "80%", label: "Time saved" },
];

const FEATURES_LEFT = [
  { icon: Layers, title: "All-in-one platform", text: "Composer, calendar, queue and analytics in a single calm workspace." },
  { icon: Clock, title: "Time-saving automations", text: "Autopilot drafts and schedules so you don't have to." },
  { icon: Sparkles, title: "AI-powered insights", text: "Tone, timing and topics tuned to your voice." },
];
const FEATURES_RIGHT = [
  { icon: BarChart3, title: "Advanced analytics", text: "Reach, engagement and momentum across every channel." },
  { icon: Users, title: "Collaboration built-in", text: "Share drafts, review queues and approve as a team." },
  { icon: ShieldCheck, title: "24/7 private support", text: "Self-hosted and API-native, with docs always on." },
];

export default function StatsShowcase() {
  return (
    <section className="relative overflow-hidden border-y border-border bg-white py-20 lg:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(40% 30% at 50% 0%, rgba(0,200,83,0.08) 0%, rgba(0,200,83,0) 60%), radial-gradient(36% 26% at 50% 100%, rgba(90,166,221,0.08) 0%, rgba(90,166,221,0) 60%)",
        }}
      />
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="flex flex-col items-center text-center">
          <span
            className="inline-flex w-fit items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.16em]"
            style={{ background: "rgba(0,200,83,0.10)", color: GREEN }}
          >
            Powering growth
          </span>
          <h2 className="mt-5 font-display text-[34px] font-extrabold tracking-tight text-[#1a1a1a] sm:text-[46px]">
            Powering your social growth.
          </h2>
        </div>

        {/* stats band */}
        <div className="mt-10 grid gap-4 sm:grid-cols-3">
          {STATS.map((s) => (
            <div
              key={s.label}
              className="flex items-center justify-center gap-3 rounded-2xl border border-border bg-white px-5 py-5 text-center shadow-[0_20px_50px_-40px_rgba(20,30,50,0.4)]"
            >
              <span className="grid h-10 w-10 place-items-center rounded-xl" style={{ background: "rgba(0,200,83,0.12)", color: GREEN }}>
                <s.icon className="h-5 w-5" />
              </span>
              <span className="leading-tight text-left">
                <span className="block font-display text-[26px] font-extrabold text-[#1a1a1a]">{s.value}</span>
                <span className="block text-[12.5px] text-muted-foreground">{s.label}</span>
              </span>
            </div>
          ))}
        </div>

        {/* central showcase with flanking features */}
        <div className="mt-14 grid gap-8 lg:grid-cols-3 lg:items-center">
          {/* left features */}
          <div className="space-y-5">
            {FEATURES_LEFT.map((f) => (
              <div key={f.title} className="rounded-2xl border border-border bg-white p-5 shadow-[0_18px_40px_-36px_rgba(20,30,50,0.4)]">
                <span className="grid h-11 w-11 place-items-center rounded-xl" style={{ background: "rgba(0,200,83,0.12)", color: GREEN }}>
                  <f.icon className="h-5 w-5" strokeWidth={2.2} />
                </span>
                <h3 className="mt-3.5 text-[16px] font-bold text-[#1a1a1a]">{f.title}</h3>
                <p className="mt-1 text-[13px] leading-relaxed text-muted-foreground">{f.text}</p>
              </div>
            ))}
          </div>

          {/* center visual */}
          <div className="relative">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-6 -z-10 rounded-[2.4rem] opacity-70 blur-3xl"
              style={{ background: `radial-gradient(closest-side, rgba(90,166,221,0.18), rgba(90,166,221,0))` }}
            />
            <div className="overflow-hidden rounded-[1.6rem] border border-border bg-white p-6 shadow-[0_40px_90px_-50px_rgba(20,30,50,0.45)]">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-muted-foreground/70">overview</span>
                <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold" style={{ color: GREEN }}>
                  <span className="h-1.5 w-1.5 rounded-full" style={{ background: GREEN }} /> Live
                </span>
              </div>
              <div className="mt-4 grid grid-cols-2 gap-3">
                {[
                  { icon: TrendingUp, v: "12.4k", l: "Reach", c: GREEN },
                  { icon: Users, v: "938", l: "Engagement", c: BLUE },
                  { icon: Clock, v: "9:00", l: "Next post", c: GREEN },
                  { icon: BarChart3, v: "+38%", l: "This week", c: BLUE },
                ].map((m) => (
                  <div key={m.l} className="rounded-xl border border-border bg-[#fafafa] p-3">
                    <span className="inline-grid h-8 w-8 place-items-center rounded-lg" style={{ background: `${m.c}1f`, color: m.c }}>
                      <m.icon className="h-4 w-4" />
                    </span>
                    <p className="mt-2 text-[18px] font-extrabold text-[#1a1a1a]">{m.v}</p>
                    <p className="text-[11px] text-muted-foreground">{m.l}</p>
                  </div>
                ))}
              </div>
              {/* mini chart */}
              <div className="mt-3 rounded-xl border border-border bg-[#fafafa] p-3">
                <svg viewBox="0 0 200 60" className="h-16 w-full">
                  <defs>
                    <linearGradient id="g1" x1="0" x2="0" y1="0" y2="1">
                      <stop offset="0%" stopColor={GREEN} stopOpacity="0.35" />
                      <stop offset="100%" stopColor={GREEN} stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  <path d="M0,45 C30,40 50,20 80,24 C110,28 130,12 160,16 C180,19 200,10 200,10 L200,60 L0,60 Z" fill="url(#g1)" />
                  <path d="M0,45 C30,40 50,20 80,24 C110,28 130,12 160,16 C180,19 200,10 200,10" fill="none" stroke={GREEN} strokeWidth="2.5" strokeLinecap="round" />
                </svg>
              </div>
            </div>
          </div>

          {/* right features */}
          <div className="space-y-5">
            {FEATURES_RIGHT.map((f) => (
              <div key={f.title} className="rounded-2xl border border-border bg-white p-5 shadow-[0_18px_40px_-36px_rgba(20,30,50,0.4)]">
                <span className="grid h-11 w-11 place-items-center rounded-xl" style={{ background: "rgba(90,166,221,0.14)", color: BLUE }}>
                  <f.icon className="h-5 w-5" strokeWidth={2.2} />
                </span>
                <h3 className="mt-3.5 text-[16px] font-bold text-[#1a1a1a]">{f.title}</h3>
                <p className="mt-1 text-[13px] leading-relaxed text-muted-foreground">{f.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}