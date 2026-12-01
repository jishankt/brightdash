import { Link } from "@tanstack/react-router";
import { PenLine, CalendarClock, Sparkles, Workflow, ArrowUpRight, Check, Clock, Layers, TrendingUp } from "lucide-react";

const GREEN = "#00c853";
const BLUE = "#5AA6DD";
const CHIPS = ["LinkedIn", "Instagram", "Facebook", "YouTube", "Pinterest"];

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

      {/* Bento grid */}
      <div className="mt-12 grid gap-5 lg:grid-cols-6 lg:grid-rows-2">
        {/* Featured: Studio composer — large, spans 4 cols / 2 rows */}
        <div className="group relative overflow-hidden rounded-[1.75rem] border border-border bg-white p-8 shadow-[0_30px_60px_-48px_rgba(20,30,50,0.45)] transition-all hover:-translate-y-1 hover:shadow-[0_44px_70px_-44px_rgba(20,30,50,0.5)] lg:col-span-4 lg:row-span-2 lg:p-10">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full opacity-60 blur-3xl"
            style={{ background: `radial-gradient(closest-side, rgba(0,200,83,0.16), rgba(0,200,83,0))` }}
          />
          <div className="flex items-start justify-between">
            <span
              className="grid h-14 w-14 place-items-center rounded-2xl"
              style={{ background: "rgba(0,200,83,0.12)", color: GREEN }}
            >
              <PenLine className="h-6 w-6" strokeWidth={2.2} />
            </span>
            <span className="font-display text-[40px] font-extrabold" style={{ color: GREEN, opacity: 0.2 }}>01</span>
          </div>

          <h3 className="mt-7 font-display text-[28px] font-extrabold tracking-tight text-[#1a1a1a]">
            Create once. Make it yours.
          </h3>
          <p className="mt-2.5 max-w-md text-[14.5px] leading-relaxed text-muted-foreground">
            A focused composer with live previews for every channel. Write the idea, see the post land on each network before it goes out.
          </p>

          {/* embedded preview mockup */}
          <div className="mt-7 rounded-2xl border border-border bg-[#fafafa] p-4">
            <div className="flex flex-wrap gap-2">
              {CHIPS.map((p) => (
                <span
                  key={p}
                  className="rounded-full border border-border bg-white px-2.5 py-1 text-[11px] font-medium text-[#1a1a1a]/70"
                >
                  {p}
                </span>
              ))}
            </div>
            <div className="mt-3 rounded-xl border border-border bg-white p-3 text-[12.5px] leading-relaxed text-[#1a1a1a]/70">
              Your best work deserves to be seen. Build with intention. Share with consistency.
              <span className="mt-1.5 block font-semibold" style={{ color: GREEN }}>#buildinpublic #saas #founders</span>
            </div>
            <div className="mt-3 flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-muted-foreground">
                <Clock className="h-3 w-3" /> Today, 9:00 AM
              </span>
              <span
                className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[11.5px] font-semibold text-white"
                style={{ background: GREEN }}
              >
                Schedule post <ArrowUpRight className="h-3 w-3" />
              </span>
            </div>
          </div>

          <Link
            to="/studio-composer"
            className="mt-7 inline-flex items-center gap-1.5 text-[13px] font-bold transition-colors"
            style={{ color: GREEN }}
          >
            Open Studio composer <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Calendar — spans 2 cols / 1 row */}
        <div className="group relative overflow-hidden rounded-[1.5rem] border border-border bg-white p-7 shadow-[0_24px_50px_-46px_rgba(20,30,50,0.45)] transition-all hover:-translate-y-1 hover:shadow-[0_40px_70px_-46px_rgba(20,30,50,0.5)] lg:col-span-2">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-30"
            style={{ background: BLUE }}
          />
          <div className="flex items-start justify-between">
            <span
              className="grid h-12 w-12 place-items-center rounded-2xl"
              style={{ background: "rgba(90,166,221,0.14)", color: BLUE }}
            >
              <CalendarClock className="h-5 w-5" strokeWidth={2.2} />
            </span>
            <span className="font-display text-[32px] font-extrabold" style={{ color: BLUE, opacity: 0.2 }}>02</span>
          </div>
          <h3 className="mt-5 font-display text-[21px] font-extrabold tracking-tight text-[#1a1a1a]">
            A plan you can see.
          </h3>
          <p className="mt-2 text-[13.5px] leading-relaxed text-muted-foreground">
            A visual calendar, smart timing and one organized queue.
          </p>
        </div>

        {/* Autopilot — spans 2 cols / 1 row */}
        <div className="group relative overflow-hidden rounded-[1.5rem] border border-border bg-white p-7 shadow-[0_24px_50px_-46px_rgba(20,30,50,0.45)] transition-all hover:-translate-y-1 hover:shadow-[0_40px_70px_-46px_rgba(20,30,50,0.5)] lg:col-span-2">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-30"
            style={{ background: GREEN }}
          />
          <div className="flex items-start justify-between">
            <span
              className="grid h-12 w-12 place-items-center rounded-2xl"
              style={{ background: "rgba(0,200,83,0.12)", color: GREEN }}
            >
              <Sparkles className="h-5 w-5" strokeWidth={2.2} />
            </span>
            <span className="font-display text-[32px] font-extrabold" style={{ color: GREEN, opacity: 0.2 }}>03</span>
          </div>
          <h3 className="mt-5 font-display text-[21px] font-extrabold tracking-tight text-[#1a1a1a]">
            Ideas, always on tap.
          </h3>
          <p className="mt-2 text-[13.5px] leading-relaxed text-muted-foreground">
            AI Autopilot with your persona, tone and cadence.
          </p>
        </div>

        {/* Workflows — full width row */}
        <div className="group relative overflow-hidden rounded-[1.5rem] border border-border bg-white p-7 shadow-[0_24px_50px_-46px_rgba(20,30,50,0.45)] transition-all hover:-translate-y-1 hover:shadow-[0_40px_70px_-46px_rgba(20,30,50,0.5)] lg:col-span-6">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-25"
            style={{ background: BLUE }}
          />
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
            <div className="flex items-start gap-4">
              <span
                className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl"
                style={{ background: "rgba(90,166,221,0.14)", color: BLUE }}
              >
                <Workflow className="h-5 w-5" strokeWidth={2.2} />
              </span>
              <div>
                <span className="font-display text-[12px] font-extrabold" style={{ color: BLUE, opacity: 0.6 }}>04 · WORKFLOWS</span>
                <h3 className="mt-0.5 font-display text-[21px] font-extrabold tracking-tight text-[#1a1a1a]">
                  Run workflows on your terms.
                </h3>
                <p className="mt-1.5 max-w-xl text-[13.5px] leading-relaxed text-muted-foreground">
                  Automate with visual flows, webhooks and notifications across every channel.
                </p>
              </div>
            </div>
            <div className="ml-auto flex flex-wrap gap-2 sm:justify-end">
              {[
                { icon: TrendingUp, label: "Triggers" },
                { icon: Layers, label: "Webhooks" },
                { icon: Check, label: "Notifications" },
              ].map((b) => (
                <span
                  key={b.label}
                  className="inline-flex items-center gap-1.5 rounded-full border border-border bg-muted/40 px-3 py-1.5 text-[12px] font-semibold text-[#1a1a1a]/70"
                >
                  <b.icon className="h-3.5 w-3.5" style={{ color: GREEN }} /> {b.label}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}