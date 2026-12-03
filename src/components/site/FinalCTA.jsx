import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

const NAVY = "#1A1A1A";
const GREEN = "#00C853";

export default function FinalCTA() {
  return (
    <section className="bg-white px-5 pb-28 sm:px-8">
      <div
        className="mx-auto max-w-[1080px] rounded-[28px] px-10 py-20 text-center sm:py-24"
        style={{ background: NAVY }}
      >
        <h2 className="mx-auto max-w-2xl font-display text-[30px] font-extrabold leading-tight tracking-tight text-white sm:text-[40px]">
          Start publishing on autopilot today
        </h2>
        <p className="mx-auto mt-4 max-w-md text-[15px] text-white/70">
          Write once, show up everywhere. Free to start — no credit card required.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            to="/overview"
            className="inline-flex items-center gap-1.5 rounded-full px-6 py-3 text-[14px] font-bold text-white transition-transform hover:-translate-y-0.5"
            style={{ background: GREEN }}
          >
            Start Free Trial <ArrowRight className="h-4 w-4" />
          </Link>
          <button className="inline-flex items-center gap-1.5 rounded-full border border-white/30 px-6 py-3 text-[14px] font-semibold text-white transition-colors hover:bg-white/10">
            Book a demo
          </button>
        </div>
      </div>
    </section>
  );
}