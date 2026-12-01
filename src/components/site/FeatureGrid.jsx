import { PenLine, CalendarClock, Sparkles, Workflow, ArrowUpRight } from "lucide-react";

const CARDS = [
  { n: "01", icon: PenLine, title: "Create once. Make it yours.", text: "A focused composer with live previews for every channel.", span: "lg:col-span-2" },
  { n: "02", icon: CalendarClock, title: "A plan you can actually see.", text: "A visual calendar, smart timing and one organized queue.", span: "" },
  { n: "03", icon: Sparkles, title: "Ideas, always on tap.", text: "AI Autopilot with your chosen persona, tone and cadence.", span: "" },
  { n: "04", icon: Workflow, title: "Run workflows on your terms.", text: "Automate with visual flows, webhooks and notifications.", span: "lg:col-span-2" },
];

export default function FeatureGrid() {
  return (
    <section className="mx-auto max-w-[1180px] px-6 py-16">
      <div className="flex flex-col items-center text-center">
        <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-brand-violet/25 bg-brand-violetSoft px-3 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-brand-violet">
          More space to create
        </span>
        <h2 className="mt-5 max-w-2xl font-display text-[34px] font-extrabold tracking-tight text-brand-ink sm:text-[40px]">
          Your entire content rhythm.
        </h2>
        <p className="mt-3 max-w-lg text-[15px] leading-relaxed text-muted-foreground">
          Four calm, capable tools that take the busywork off your desk and keep your voice front and center.
        </p>
      </div>

      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {CARDS.map((c) => (
          <div
            key={c.n}
            className={`surface rise group relative overflow-hidden p-6 transition-all hover:-translate-y-1 hover:border-brand-violet/40 hover:shadow-[0_30px_60px_-40px_rgba(16,185,129,0.5)] ${c.span}`}
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-brand-violet/10 opacity-0 blur-2xl transition-opacity group-hover:opacity-100"
            />
            <div className="flex items-start justify-between">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-brand-violetSoft to-brand-mint text-brand-violet">
                <c.icon className="h-5 w-5" />
              </span>
              <span className="font-display text-[28px] font-extrabold text-brand-violet/25">{c.n}</span>
            </div>
            <h3 className="mt-4 font-display text-[20px] font-extrabold tracking-tight text-brand-ink">{c.title}</h3>
            <p className="mt-1.5 text-[14px] leading-relaxed text-muted-foreground">{c.text}</p>
            <span className="mt-4 inline-flex items-center gap-1 text-[12.5px] font-semibold text-brand-violet opacity-0 transition-opacity group-hover:opacity-100">
              Learn more <ArrowUpRight className="h-3.5 w-3.5" />
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}