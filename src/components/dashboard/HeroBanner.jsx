import { ArrowRight, RefreshCw } from "lucide-react";
import { toast } from "sonner";
import { workspace } from "@/lib/dashboardData";

export default function HeroBanner() {
  return (
    <section
      className="relative overflow-hidden rounded-[26px] px-6 py-8 sm:px-9 sm:py-10"
      style={{
        backgroundImage:
          "linear-gradient(112deg, #FFE07A 0%, #FFBE7C 44%, #FF9AB8 100%)",
      }}
    >
      <div
        aria-hidden="true"
        className="breathe pointer-events-none absolute -right-16 -top-24 h-72 w-72 rounded-full bg-white/45 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-28 left-1/3 h-64 w-64 rounded-full bg-white/30 blur-3xl"
      />

      <div className="relative flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-xl">
          <p className="eyebrow flex items-center gap-2 text-brand-ink/60">
            <span className="h-1.5 w-1.5 rounded-full bg-brand-ink/50" />
            Your creative control room
          </p>
          <h1 className="mt-3 font-display text-[38px] font-extrabold leading-[0.98] tracking-tight text-brand-ink sm:text-[52px]">
            A good day to
            <br />
            show up.
          </h1>
          <div className="mt-5 flex flex-wrap items-center gap-x-2.5 gap-y-1.5 text-[13px] font-medium text-brand-ink/65">
            <span>{workspace.date}</span>
            <span className="h-1 w-1 rounded-full bg-brand-ink/30" />
            <span>Your workspace at a glance</span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            onClick={() => toast("Live data sync is next up.")}
            className="inline-flex items-center gap-2 rounded-full border border-brand-ink/20 bg-white/40 px-4 py-2.5 text-[13px] font-semibold text-brand-ink backdrop-blur transition-colors hover:bg-white/70"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            Sync live data
          </button>
          <button
            onClick={() => toast("The post composer is next up.")}
            className="inline-flex items-center gap-1.5 rounded-full bg-brand-ink px-4 py-2.5 text-[13px] font-semibold text-white shadow-[0_14px_30px_-18px_rgba(30,23,18,0.9)] transition-transform hover:-translate-y-0.5"
          >
            Create post
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </section>
  );
}