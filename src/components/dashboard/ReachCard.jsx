import { ArrowUpRight } from "lucide-react";
import ReachChart from "./ReachChart";
import { reach, reachSummary } from "@/lib/dashboardData";

export default function ReachCard() {
  return (
    <section className="surface flex flex-col p-5 sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="font-display text-[17px] font-extrabold tracking-tight text-brand-ink">
            Audience activity & reach
          </h2>
          <p className="mt-0.5 text-[12.5px] text-muted-foreground">{reachSummary.caption}</p>
        </div>
        <div className="flex items-center gap-3">
          <span className="flex items-center gap-1.5 text-[11.5px] font-semibold text-brand-ink/70">
            <span className="h-2 w-3.5 rounded-full bg-brand-green" /> Reach
          </span>
          <span className="flex items-center gap-1.5 text-[11.5px] font-semibold text-brand-ink/55">
            <span className="h-0.5 w-3.5 rounded-full bg-brand-violet" style={{ backgroundImage: "repeating-linear-gradient(90deg,#6D28D9 0 4px,transparent 4px 7px)" }} /> Engagement
          </span>
          <span className="inline-flex items-center gap-1 rounded-full bg-brand-mint px-2.5 py-1 text-[11.5px] font-bold text-brand-green">
            <ArrowUpRight className="h-3 w-3" />
            {reachSummary.delta}
          </span>
        </div>
      </div>

      <div className="mt-4 flex items-baseline gap-2">
        <span className="font-display text-[32px] font-extrabold leading-none tracking-tight text-brand-ink">
          {reachSummary.total}
        </span>
        <span className="text-[12px] font-medium text-muted-foreground">total reach</span>
      </div>

      <div className="mt-3">
        <ReachChart data={reach} />
      </div>
    </section>
  );
}