import { Link } from "@tanstack/react-router";
import { ArrowRight, Play, Search, Sparkles } from "lucide-react";
import { Image } from "@/components/ui/image";

const GREEN = "#00c853";
const BLUE = "#5AA6DD";
const LOGO = "https://base44.app/api/apps/6b0e5fbf28924157bd6f576e/files/mp/public/6b0e5fbf28924157bd6f576e/3b222fe26c25712e692b3d72fec3ba02_octopuslogomark.png";

const BG =
  "https://media.base44.com/images/public/6b0e5fbf28924157bd6f576e/d9d09c0725681a88ee31e87bc7de5b56_generated_image.png";
const SUMMIT =
  "https://media.base44.com/images/public/6b0e5fbf28924157bd6f576e/f50f7015678ede59d874fd3147c1cbc2_generated_image.png";
const PORTRAIT =
  "https://media.base44.com/images/public/6b0e5fbf28924157bd6f576e/42369d441269daf5103dedcc2e1ad851_generated_image.png";

const TAGS = ["LinkedIn", "Instagram", "YouTube"];

export default function LandingHero() {
  return (
    <section className="relative isolate overflow-hidden">
      {/* full-bleed mountain background */}
      <Image
        src={BG}
        alt=""
        aria-hidden="true"
        fittingType="fill"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(8,18,24,0.45) 0%, rgba(8,18,24,0.25) 38%, rgba(8,18,24,0.55) 100%)",
        }}
      />

      <div className="relative mx-auto grid min-h-[80vh] max-w-[1280px] grid-cols-1 lg:grid-cols-[1fr_0.36fr]">
        {/* thin vertical divider */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-12 top-12 hidden w-px bg-white/40 lg:left-[63.5%]"
        />

        {/* Left content */}
        <div className="flex flex-col justify-center px-5 py-16 sm:px-10 lg:py-24 lg:pr-14">
          <span
            className="inline-flex w-fit items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-white"
            style={{ background: "rgba(255,255,255,0.12)", border: "1px solid rgba(255,255,255,0.28)" }}
          >
            <Sparkles className="h-3 w-3" style={{ color: GREEN }} /> Your content. Your control.
          </span>

          <h1 className="mt-5 font-display text-[44px] font-extrabold leading-[1.02] tracking-tight text-white sm:text-[60px] lg:text-[66px]">
            Write once.
            <br />
            <span className="bg-clip-text text-transparent" style={{ backgroundImage: `linear-gradient(90deg, ${GREEN}, ${BLUE})` }}>
              Show up everywhere.
            </span>
          </h1>

          <p className="mt-5 max-w-md text-[15px] leading-relaxed text-white/85 sm:text-[16px]">
            One idea becomes posts for LinkedIn, Instagram, Facebook, YouTube and Pinterest — drafted by AI, scheduled at the best time, published through your own private connections.
          </p>

          {/* search bar */}
          <div className="mt-7 flex w-full max-w-md items-center gap-2 rounded-full bg-white/95 p-1.5 pl-5 shadow-[0_24px_60px_-30px_rgba(0,0,0,0.55)]">
            <Search className="h-4.5 w-4.5 shrink-0 text-[#1a1a1a]/40" />
            <input
              type="text"
              placeholder="Channel, topic or campaign"
              className="flex-1 bg-transparent py-2 text-[14px] text-[#1a1a1a] outline-none placeholder:text-[#1a1a1a]/45"
            />
            <button
              className="grid h-10 w-10 shrink-0 place-items-center rounded-full text-white transition-transform hover:-translate-y-0.5"
              style={{ background: GREEN, boxShadow: `0 12px 24px -10px ${GREEN}` }}
              aria-label="Search"
            >
              <ArrowRight className="h-4.5 w-4.5" strokeWidth={2.4} />
            </button>
          </div>

          {/* tag pills */}
          <div className="mt-4 flex flex-wrap gap-2">
            {TAGS.map((t) => (
              <span
                key={t}
                className="rounded-full border border-white/30 bg-white/10 px-3.5 py-1.5 text-[12.5px] font-semibold text-white backdrop-blur-sm"
              >
                {t}
              </span>
            ))}
          </div>

          {/* CTA card */}
          <div className="mt-9 flex w-full max-w-md items-stretch overflow-hidden rounded-2xl bg-white/95 shadow-[0_30px_70px_-32px_rgba(0,0,0,0.6)]">
            <div className="flex-1 p-5">
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#1a1a1a]/50">Autopilot</p>
              <p className="mt-1.5 text-[18px] font-extrabold tracking-tight text-[#1a1a1a]">Your week, on autopilot</p>
              <Link
                to="/overview"
                className="mt-3 inline-flex items-center gap-1.5 text-[13px] font-bold"
                style={{ color: GREEN }}
              >
                <Play className="h-3.5 w-3.5 fill-current" /> Watch a 60s tour
              </Link>
            </div>
            <div className="relative w-28 shrink-0 overflow-hidden">
              <Image src={PORTRAIT} alt="" fittingType="fill" className="h-full w-full" />
              <span className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-black/5" />
            </div>
          </div>
        </div>

        {/* Right sidebar */}
        <div className="hidden flex-col justify-between px-5 py-16 lg:flex lg:px-10">
          <div>
            <p className="font-display text-[60px] font-extrabold leading-none tracking-tight text-white sm:text-[72px]">
              38K+
            </p>
            <p className="mt-4 max-w-[15rem] text-[14px] leading-relaxed text-white/85">
              Posts published on autopilot across every channel — no copy-paste, no scheduling busywork.
            </p>
          </div>

          <div className="relative overflow-hidden rounded-2xl shadow-[0_30px_70px_-30px_rgba(0,0,0,0.5)]">
            <Image src={SUMMIT} alt="" fittingType="fill" className="h-56 w-full object-cover" />
            <span className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-white/15" />
          </div>

          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-white/60">Powered by</p>
            <div className="mt-2.5 flex items-center gap-2.5">
              <img src={LOGO} alt="Octopus Reach" className="h-8 w-8 rounded-lg object-cover" />
              <span className="font-display text-[15px] font-extrabold tracking-tight text-white">octopus reach</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}