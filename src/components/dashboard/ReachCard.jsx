import { ArrowUpRight } from "lucide-react";
import ReachChart from "./ReachChart";
import { reach, reachSummary } from "@/lib/dashboardData";

export default function ReachCard() {
  return (
    <section className="surface flex flex-col p-5 sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="font-display text-[17px] font-extrabold tracking-tight text-brand-ink">
            Audience activity &amp; reach
          </h2>
          <p className="mt-0.5 text-[12.5px] text-muted-foreground">{reachSummary.caption}</p>
        </div>
        <span className="inline-flex items-center gap-1 rounded-full bg-brand-mint px-2.5 py-1 text-[11.5px] font-bold text-brand-lagoon">
          <ArrowUpRight className="h-3 w-3" />
          {reachSummary.delta}
        </span>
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