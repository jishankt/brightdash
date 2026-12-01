import { useState } from "react";
import { cn } from "@/lib/utils";
import DarkGauge from "@/components/charts/DarkGauge";
import DarkLineChart from "@/components/charts/DarkLineChart";
import DarkBarChart from "@/components/charts/DarkBarChart";
import {
  platformGaugeLegend,
  trajectorySeries,
  trajectoryLabelsDay,
  momentumLabels,
  momentumData,
  momentumTotal,
  interactionLabels,
  interactionSeries,
} from "@/lib/platformData";

const RANGES = ["Hourly", "Daily", "Weekly", "Monthly", "Yearly"];

export default function PerformanceEngine({ trajectoryLabels = trajectoryLabelsDay }) {
  const [range, setRange] = useState("Daily");
  return (
    <section>
      <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="font-heading text-[22px] font-extrabold tracking-tight text-foreground">Dynamic Performance Engine</h2>
          <p className="text-[13px] text-muted-foreground">Live real-time telemetry from connected platform feeds & audience interactions</p>
        </div>
        <div className="flex gap-1 rounded-full border border-border bg-card p-1">
          {RANGES.map((r) => (
            <button
              key={r}
              onClick={() => setRange(r)}
              className={cn(
                "rounded-full px-3.5 py-1.5 text-[12px] font-semibold transition-colors",
                range === r ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"
              )}
            >
              {r}
            </button>
          ))}
        </div>
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        <DarkGauge label="Active Feed" value={100} legend={platformGaugeLegend} />
        <DarkLineChart title="Multi-Channel Trajectory" subtitle="Synchronized telemetry across reach, impressions & engagement" labels={trajectoryLabels} series={trajectorySeries} badge="Live Feed" />
        <DarkLineChart title="Momentum Surge & Velocity" labels={momentumLabels} series={[{ name: "Impressions", color: "#22D3EE", data: momentumData }]} rightLabel={momentumTotal} />
        <DarkBarChart title="Interaction Volume per Period" labels={interactionLabels} series={interactionSeries} badge="Density" />
      </div>
    </section>
  );
}