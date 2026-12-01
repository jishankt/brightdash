import { PenLine, CalendarClock, Sparkles, Workflow, ArrowUpRight } from "lucide-react";

const GREEN = "#00c853";
const BLUE = "#5AA6DD";

const CARDS = [
  {
    n: "01",
    icon: PenLine,
    title: "Create once. Make it yours.",
    text: "A focused composer with live previews for every channel. Write the idea, see the post.",
    span: "lg:col-span-2",
    color: GREEN,
  },
  {
    n: "02",
    icon: CalendarClock,
    title: "A plan you can see.",
    text: "A visual calendar, smart timing and one organized queue.",
    span: "",
    color: BLUE,
  },
  {
    n: "03",
    icon: Sparkles,
    title: "Ideas, always on tap.",
    text: "AI Autopilot with your persona, tone and cadence.",
    span: "",
    color: GREEN,
  },
  {
    n: "04",
    icon: Workflow,
    title: "Run workflows on your terms.",
    text: "Automate with visual flows, webhooks and notifications across every channel.",
    span: "lg:col-span-2",
    color: BLUE,
  },
];

export default function FeatureGrid() {
  return (
    <section id="features" className="mx-auto max-w-[1280px] px-5 py-20 sm:px-8 lg:py-28">
      <div className="flex flex-col items-center text-center">
        <span
          className="inline-flex w-fit items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.16em]"
          style={{ background: "rgba(0,200,83,0.10)", color: GREEN }}
        >
          More space to create
        </span>
        <h2 className="mt-5 max-w-2xl font-display text-[36px] font-extrabold tracking-tight text-[#1a1a1a] sm:text-[48px]">
          Your entire content rhythm.
        </h2>
        <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-muted-foreground sm:text-[16px]">
          Four calm, capable tools that take the busywork off your desk and keep your voice front and center.
        </p>
      </div>

      <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {CARDS.map((c) => (
          <div
            key={c.n}
            className="group relative overflow-hidden rounded-[1.5rem] border border-border bg-white p-7 shadow-[0_24px_50px_-44px_rgba(20,30,50,0.45)] transition-all hover:-translate-y-1 hover:shadow-[0_40px_70px_-44px_rgba(20,30,50,0.5)] sm:p-8"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full opacity-0 blur-3xl transition-opacity group-hover:opacity-100"
              style={{ background: c.color, opacity: 0 }}
            />
            <div
              className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-20"
              style={{ background: c.color }}
            />
            <div className="flex items-start justify-between">
              <span
                className="grid h-12 w-12 place-items-center rounded-2xl"
                style={{ background: `${c.color}1f`, color: c.color }}
              >
                <c.icon className="h-5 w-5" strokeWidth={2.2} />
              </span>
              <span className="font-display text-[32px] font-extrabold" style={{ color: c.color, opacity: 0.22 }}>
                {c.n}
              </span>
            </div>
            <h3 className="mt-6 font-display text-[22px] font-extrabold tracking-tight text-[#1a1a1a]">{c.title}</h3>
            <p className="mt-2.5 text-[14px] leading-relaxed text-muted-foreground">{c.text}</p>
            <span
              className="mt-5 inline-flex items-center gap-1 text-[12.5px] font-semibold opacity-0 transition-opacity group-hover:opacity-100"
              style={{ color: c.color }}
            >
              Learn more <ArrowUpRight className="h-3.5 w-3.5" />
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}