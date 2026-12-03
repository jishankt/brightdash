import { Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { cn } from "@/lib/utils";
import HeroDashboard from "@/components/site/HeroDashboard";

const NAVY = "#1A1A1A";
const SLATE = "#4A4A4A";
const GREEN = "#00C853";
const CHECKS = ["Self-hosted", "PostgreSQL 16", "Official OAuth APIs", "Multi-tenant"];
const TABS = ["Create", "Automate", "Approve", "Analyze"];

export default function ModernHero() {
  return (
    <section className="relative overflow-hidden bg-white pt-20 pb-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          backgroundImage:
            "radial-gradient(42% 30% at 50% -2%, rgba(0,200,83,0.06), transparent 70%), radial-gradient(30% 22% at 92% 6%, rgba(90,166,221,0.07), transparent 70%)",
        }}
      />
      <div className="mx-auto max-w-[1100px] px-5 text-center sm:px-8">
        <div
          className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-[12.5px] font-semibold"
          style={{ background: "#F8F9FA", border: "1px solid #ECECF0", color: NAVY }}
        >
          <span className="h-2 w-2 rounded-full" style={{ background: GREEN }} />
          AI Image-to-Caption
          <span style={{ color: "#D8D8DE" }}>•</span>
          Live AI Edit
          <span style={{ color: "#D8D8DE" }}>•</span>
          PostgreSQL 16
          <ArrowRight className="h-3.5 w-3.5" style={{ color: GREEN }} />
        </div>

        <h1
          className="mx-auto mt-8 max-w-[860px] font-display text-[40px] font-extrabold leading-[1.07] tracking-tight sm:text-[60px]"
          style={{ color: NAVY }}
        >
          Write once. <span style={{ color: GREEN }}>Show up</span> everywhere.
        </h1>

        <p
          className="mx-auto mt-6 max-w-[600px] text-[16px] leading-relaxed sm:text-[18px]"
          style={{ color: SLATE }}
        >
          Octopus Reach turns one idea or image into publish-ready posts for LinkedIn, Instagram, Facebook, YouTube, Pinterest, and Google Business — drafted by AI, stored in PostgreSQL, and published through your own official APIs.
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <Link
            to="/overview"
            className="inline-flex items-center gap-1.5 rounded-full px-7 py-3.5 text-[14.5px] font-bold text-white transition-transform hover:-translate-y-0.5"
            style={{ background: GREEN }}
          >
            Launch Studio <ArrowRight className="h-4 w-4" />
          </Link>
          <a
            href="#features"
            className="inline-flex items-center gap-1.5 rounded-full px-7 py-3.5 text-[14.5px] font-semibold transition-colors hover:bg-black/[0.02]"
            style={{ border: "1px solid #E5E7EB", color: NAVY }}
          >
            See how it works <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-2.5">
          {CHECKS.map((c) => (
            <span key={c} className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold" style={{ color: NAVY }}>
              <Check className="h-4 w-4" style={{ color: GREEN }} /> {c}
            </span>
          ))}
        </div>

        <div className="mt-10 inline-flex items-center gap-1 rounded-full p-1" style={{ background: "#F4F5F7" }}>
          {TABS.map((t, i) => (
            <button
              key={t}
              className={cn("rounded-full px-6 py-2.5 text-[13.5px] font-semibold transition-colors", i === 0 ? "text-white" : "hover:bg-white")}
              style={i === 0 ? { background: GREEN } : { color: SLATE }}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      <div className="relative mx-auto mt-16 max-w-[1040px] px-5 sm:px-8">
        <HeroDashboard />
      </div>
    </section>
  );
}