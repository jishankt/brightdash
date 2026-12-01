import { Star, Quote } from "lucide-react";

const GREEN = "#00c853";
const BLUE = "#5AA6DD";

const TESTIMONIALS = [
  {
    name: "Amanda Reyes",
    role: "Brand Lead, Northwind",
    quote: "Octopus Reach replaced four tools. I write once and it lands polished on every channel, on time, every time.",
    initials: "AR",
    accent: GREEN,
  },
  {
    name: "Devon Park",
    role: "Founder, Lumen Studio",
    quote: "The autopilot drafts are scary good. My voice, my tone, but none of the busywork. Hours back every week.",
    initials: "DP",
    accent: BLUE,
  },
  {
    name: "Priya Nair",
    role: "Ops Manager, Tidal Co.",
    quote: "Self-hosting was the dealbreaker. Tokens stay on our server, posts go out through real APIs. Total control.",
    initials: "PN",
    accent: GREEN,
  },
];

export default function Testimonials() {
  return (
    <section className="mx-auto max-w-[1280px] px-5 py-20 sm:px-8 lg:py-28">
      <div className="flex flex-col items-center text-center">
        <span
          className="inline-flex w-fit items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.16em]"
          style={{ background: "rgba(0,200,83,0.10)", color: GREEN }}
        >
          Our customers are saying
        </span>
        <h2 className="mt-5 font-display text-[34px] font-extrabold tracking-tight text-[#1a1a1a] sm:text-[46px]">
          Success stories from users
        </h2>
      </div>

      <div className="mt-12 grid gap-5 md:grid-cols-3">
        {TESTIMONIALS.map((t) => (
          <div
            key={t.name}
            className="relative flex flex-col rounded-[1.5rem] border border-border bg-white p-7 shadow-[0_24px_50px_-44px_rgba(20,30,50,0.45)]"
          >
            <Quote className="absolute right-6 top-6 h-8 w-8 opacity-15" style={{ color: t.accent }} />
            <div className="flex gap-0.5">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-4 w-4" style={{ color: GREEN, fill: GREEN }} />
              ))}
            </div>
            <p className="mt-4 text-[14.5px] leading-relaxed text-[#1a1a1a]/80">"{t.quote}"</p>
            <div className="mt-6 flex items-center gap-3">
              <span
                className="grid h-11 w-11 place-items-center rounded-full text-[13px] font-bold text-white"
                style={{ background: t.accent }}
              >
                {t.initials}
              </span>
              <span className="leading-tight">
                <span className="block text-[14px] font-bold text-[#1a1a1a]">{t.name}</span>
                <span className="block text-[12px] text-muted-foreground">{t.role}</span>
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}