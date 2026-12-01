import { PenLine, CalendarClock, Sparkles, Workflow, ArrowUpRight } from "lucide-react";

const CARDS = [
  { n: "01", icon: PenLine, title: "Create once. Make it yours.", text: "A focused composer with live previews for every channel.", span: "lg:col-span-2", tone: "from-brand-violetSoft to-brand-mint" },
  { n: "02", icon: CalendarClock, title: "A plan you can see.", text: "A visual calendar, smart timing and one organized queue.", span: "", tone: "from-brand-lemonSoft to-brand-blush" },
  { n: "03", icon: Sparkles, title: "Ideas, always on tap.", text: "AI Autopilot with your persona, tone and cadence.", span: "", tone: "from-brand-lilac to-brand-violetSoft" },
  { n: "04", icon: Workflow, title: "Run workflows on your terms.", text: "Automate with visual flows, webhooks and notifications across every channel.", span: "lg:col-span-2", tone: "from-brand-mint to-brand-violetSoft" },
];

export default function FeatureGrid() {
  return (
    <section className="mx-auto max-w-[1280px] px-5 py-16 sm:px-8 lg:py-20">
      <div className="flex flex-col items-center text-center">
        <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-brand-violet/25 bg-brand-violetSoft px-3 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-brand-violet">
          More space to create
        </span>
        <h2 className="mt-5 max-w-2xl font-display text-[34px] font-extrabold tracking-tight text-brand-ink sm:text-[44px]">
          Your entire content rhythm.
        </h2>
        <p className="mt-3 max-w-lg text-[15px] leading-relaxed text-muted-foreground sm:text-[16px]">
          Four calm, capable tools that take the busywork off your desk and keep your voice front and center.
        </p>
      </div>

      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {CARDS.map((c) => (
          <div
            key={c.n}
            className={`surface rise group relative overflow-hidden p-6 transition-all hover:-translate-y-1 hover:border-brand-violet/40 hover:shadow-[0_34px_64px_-42px_rgba(16,185,129,0.5)] sm:p-7 ${c.span}`}
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full bg-brand-violet/10 opacity-0 blur-2xl transition-opacity group-hover:opacity-100"
            />
            <div className="flex items-start justify-between">
              <span className={`grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br ${c.tone} text-brand-violet`}>
                <c.icon className="h-5 w-5" />
              </span>
              <span className="font-display text-[30px] font-extrabold text-brand-violet/20">{c.n}</span>
            </div>
            <h3 className="mt-5 font-display text-[21px] font-extrabold tracking-tight text-brand-ink">{c.title}</h3>
            <p className="mt-2 text-[14px] leading-relaxed text-muted-foreground">{c.text}</p>
            <span className="mt-5 inline-flex items-center gap-1 text-[12.5px] font-semibold text-brand-violet opacity-0 transition-opacity group-hover:opacity-100">
              Learn more <ArrowUpRight className="h-3.5 w-3.5" />
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}