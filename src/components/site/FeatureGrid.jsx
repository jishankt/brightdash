import { PenLine, CalendarClock, Sparkles, Workflow } from "lucide-react";

const CARDS = [
  { n: "01", icon: PenLine, title: "Create once. Make it yours.", text: "A focused composer with live previews for every channel." },
  { n: "02", icon: CalendarClock, title: "A plan you can actually see.", text: "A visual calendar, smart timing and one organized queue." },
  { n: "03", icon: Sparkles, title: "Ideas, always on tap.", text: "AI Autopilot with your chosen persona, tone and cadence." },
  { n: "04", icon: Workflow, title: "Run workflows on your terms.", text: "Automate with visual flows, webhooks and notifications." },
];

export default function FeatureGrid() {
  return (
    <section className="mx-auto max-w-[1180px] px-6 py-14">
      <span className="mx-auto flex w-fit items-center gap-1.5 rounded-full border border-brand-violet/25 bg-brand-violetSoft px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-brand-violet">
        More space to create
      </span>
      <h2 className="mx-auto mt-5 max-w-2xl text-center font-display text-[34px] font-extrabold tracking-tight text-brand-ink">
        Your entire content rhythm.
      </h2>
      <div className="mt-10 grid gap-5 sm:grid-cols-2">
        {CARDS.map((c) => (
          <div key={c.n} className="surface rise p-6">
            <div className="flex items-start justify-between">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand-violetSoft text-brand-violet">
                <c.icon className="h-5 w-5" />
              </span>
              <span className="font-display text-[26px] font-extrabold text-brand-violet/35">{c.n}</span>
            </div>
            <h3 className="mt-4 font-display text-[20px] font-extrabold tracking-tight text-brand-ink">{c.title}</h3>
            <p className="mt-1.5 text-[14px] leading-relaxed text-muted-foreground">{c.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}