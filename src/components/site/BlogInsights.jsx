import { ArrowUpRight, CalendarDays } from "lucide-react";

const GREEN = "#00c853";
const BLUE = "#5AA6DD";

const POSTS = [
  {
    date: "02 FEBRUARY 2026",
    title: "How to optimize your posting cadence for maximum reach",
    tag: "Cadence",
    accent: GREEN,
    gradient: "linear-gradient(135deg, rgba(0,200,83,0.85), rgba(0,200,83,0.4))",
  },
  {
    date: "18 JANUARY 2026",
    title: "Repurposing one idea across six channels the calm way",
    tag: "Workflow",
    accent: BLUE,
    gradient: "linear-gradient(135deg, rgba(90,166,221,0.85), rgba(90,166,221,0.4))",
  },
  {
    date: "04 JANUARY 2026",
    title: "Self-hosting your social stack: tokens, APIs and privacy",
    tag: "Privacy",
    accent: GREEN,
    gradient: "linear-gradient(135deg, rgba(0,200,83,0.85), rgba(90,166,221,0.5))",
  },
];

export default function BlogInsights() {
  return (
    <section className="border-t border-border bg-white/60 py-20 lg:py-28">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="flex flex-col items-center text-center">
          <span
            className="inline-flex w-fit items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.16em]"
            style={{ background: "rgba(90,166,221,0.12)", color: BLUE }}
          >
            Grow smarter with our blog
          </span>
          <h2 className="mt-5 font-display text-[34px] font-extrabold tracking-tight text-[#1a1a1a] sm:text-[46px]">
            Insights & tips for social media
          </h2>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {POSTS.map((p) => (
            <article
              key={p.title}
              className="group flex flex-col overflow-hidden rounded-[1.5rem] border border-border bg-white shadow-[0_24px_50px_-44px_rgba(20,30,50,0.45)] transition-transform hover:-translate-y-1"
            >
              <div className="relative h-44 w-full overflow-hidden" style={{ background: p.gradient }}>
                <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-[11px] font-bold" style={{ color: p.accent }}>
                  {p.tag}
                </span>
                <div className="absolute bottom-4 left-4 right-4 flex items-center gap-1.5 text-[11px] font-semibold text-white/90">
                  <CalendarDays className="h-3.5 w-3.5" /> {p.date}
                </div>
              </div>
              <div className="flex flex-1 flex-col p-6">
                <h3 className="text-[16.5px] font-bold leading-snug text-[#1a1a1a]">{p.title}</h3>
                <button
                  className="mt-5 inline-flex w-fit items-center gap-1.5 text-[13px] font-bold transition-colors"
                  style={{ color: GREEN }}
                >
                  Read more <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}