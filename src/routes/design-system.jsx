import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import SiteChrome from "@/components/site/SiteChrome";

const GREEN = "#00c853";
const BLUE = "#5AA6DD";

const SWATCHES = [
  { name: "Canvas", hex: "#F9F9FB" },
  { name: "Surface", hex: "#FFFFFF" },
  { name: "Ink Primary", hex: "#1a1a1a" },
  { name: "Muted Text", hex: "#777580" },
  { name: "Border", hex: "#E7E5E1" },
  { name: "Accent · Green", hex: GREEN },
  { name: "Accent · Blue", hex: BLUE },
  { name: "Success · Sage", hex: "#247458" },
];

function DesignPage() {
  return (
    <SiteChrome>
      <section className="mx-auto max-w-[1280px] px-5 py-16 sm:px-8 lg:py-24">
        <span className="text-[12px] font-bold uppercase tracking-[0.16em]" style={{ color: GREEN }}>The Octopus Reach language</span>
        <h1 className="mt-4 font-display text-[44px] font-extrabold tracking-tight text-[#1a1a1a] sm:text-[56px]">Calm by design.</h1>
        <p className="mt-4 max-w-2xl text-[16px] leading-relaxed text-muted-foreground">
          The visual language that keeps Octopus Reach quiet, confident and easy to read across every module.
        </p>

        <div className="mt-12">
          <p className="text-[12px] font-bold uppercase tracking-[0.14em] text-muted-foreground">01 · Color palette</p>
          <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {SWATCHES.map((s) => (
              <div key={s.name} className="overflow-hidden rounded-2xl border border-border bg-white shadow-[0_20px_50px_-44px_rgba(20,30,50,0.4)]">
                <div className="h-24 w-full" style={{ background: s.hex }} />
                <div className="p-4">
                  <p className="text-[14px] font-bold text-[#1a1a1a]">{s.name}</p>
                  <p className="text-[12px] text-muted-foreground">{s.hex}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-14">
          <p className="text-[12px] font-bold uppercase tracking-[0.14em] text-muted-foreground">02 · Controls & states</p>
          <div className="mt-5 flex flex-wrap items-center gap-6 rounded-2xl border border-border bg-white p-8 shadow-[0_20px_50px_-44px_rgba(20,30,50,0.4)]">
            <button
              className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-[13px] font-semibold text-white"
              style={{ background: GREEN }}
            >
              Schedule post <ArrowRight className="h-4 w-4" />
            </button>
            <button className="rounded-full border border-border bg-white px-5 py-2.5 text-[13px] font-semibold text-[#1a1a1a] hover:bg-muted">
              Save draft
            </button>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E9F7EF] px-3 py-1.5 text-[12px] font-semibold text-[#247458]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#247458]" /> Connected
            </span>
            <span
              className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[12px] font-semibold"
              style={{ background: "rgba(90,166,221,0.16)", color: BLUE }}
            >
              <span className="h-1.5 w-1.5 rounded-full" style={{ background: BLUE }} /> Scheduled
            </span>
            <span className="text-[14px] font-medium text-[#1a1a1a]">Autopilot armed</span>
          </div>
        </div>
      </section>
    </SiteChrome>
  );
}

export const Route = createFileRoute("/design-system")({
  head: () => ({
    meta: [
      { title: "Design system · octopus reach" },
      { name: "description", content: "The visual language behind Octopus Reach — calm by design." },
    ],
  }),
  component: DesignPage,
});