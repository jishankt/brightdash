import { useState } from "react";
import { cn } from "@/lib/utils";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
} from "recharts";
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

const INDIGO = "#4f46e5";
const BLUE = "#3b82f6";

function ChartTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-xl border border-slate-200 bg-white px-3 py-2 shadow-lg">
      {label && <p className="mb-1 text-[11px] font-semibold text-slate-400">{label}</p>}
      {payload.map((p) => (
        <p key={p.name} className="flex items-center gap-1.5 text-[12px] font-semibold text-slate-700">
          <span className="h-2 w-2 rounded-full" style={{ background: p.color || p.fill }} />
          {p.name}: {p.value.toLocaleString()}
        </p>
      ))}
    </div>
  );
}

export default function PerformanceEngine({ trajectoryLabels = trajectoryLabelsDay }) {
  const [range, setRange] = useState("Daily");

  const areaData = trajectoryLabels.map((label, i) => ({
    label,
    Impressions: trajectorySeries[0].data[i],
    Reach: trajectorySeries[1].data[i],
    Engagement: trajectorySeries[2].data[i],
  }));

  const donutData = platformGaugeLegend.map((g) => ({ name: g.name, value: parseInt(g.value), color: g.color }));
  const donutTotal = donutData.reduce((s, d) => s + d.value, 0);

  const barData = interactionLabels.map((label, i) => ({
    label,
    "Likes / Direct": interactionSeries[0].data[i],
    "Comments / Shares": interactionSeries[1].data[i],
  }));

  const sourceData = momentumLabels.map((label, i) => ({ label, value: momentumData[i] }));
  const topSources = [...sourceData].sort((a, b) => b.value - a.value).slice(0, 5);
  const sourceMax = Math.max(...topSources.map((s) => s.value));

  return (
    <section>
      <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="font-heading text-[22px] font-extrabold tracking-tight text-slate-900">Dynamic Performance Engine</h2>
          <p className="text-[13px] text-slate-500">Live real-time telemetry from connected platform feeds & audience interactions</p>
        </div>
        <div className="flex gap-1 rounded-xl border border-slate-200 bg-white p-1 shadow-sm">
          {RANGES.map((r) => (
            <button
              key={r}
              onClick={() => setRange(r)}
              className={cn(
                "rounded-lg px-3.5 py-1.5 text-[12px] font-semibold transition-colors",
                range === r ? "text-white" : "text-slate-500 hover:text-slate-900"
              )}
              style={range === r ? { background: INDIGO } : undefined}
            >
              {r}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        {/* Reach & Engagement Trajectory — area chart, spans 2 cols */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:col-span-2">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h3 className="text-[15px] font-bold text-slate-900">Reach & Engagement Trajectory</h3>
              <p className="text-[12px] text-slate-500">Synchronized telemetry across reach, impressions & engagement</p>
            </div>
            <div className="flex items-center gap-3">
              {trajectorySeries.map((s) => (
                <span key={s.name} className="inline-flex items-center gap-1.5 text-[11.5px] font-semibold text-slate-600">
                  <span className="h-2 w-2 rounded-full" style={{ background: s.color }} />
                  {s.name}
                </span>
              ))}
            </div>
          </div>
          <div className="h-[260px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={areaData} margin={{ top: 6, right: 8, left: -18, bottom: 0 }}>
                <defs>
                  <linearGradient id="fillImpressions" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor={BLUE} stopOpacity={0.25} />
                    <stop offset="100%" stopColor={BLUE} stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="fillReach" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#A78BFA" stopOpacity={0.25} />
                    <stop offset="100%" stopColor="#A78BFA" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="fillEngagement" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#FBBF24" stopOpacity={0.25} />
                    <stop offset="100%" stopColor="#FBBF24" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#eef2f7" vertical={false} />
                <XAxis dataKey="label" tick={{ fontSize: 11, fill: "#94a3b8" }} axisLine={false} tickLine={false} interval={1} />
                <YAxis tick={{ fontSize: 11, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
                <Tooltip content={<ChartTooltip />} />
                <Area type="monotone" dataKey="Impressions" stroke={BLUE} strokeWidth={2} fill="url(#fillImpressions)" />
                <Area type="monotone" dataKey="Reach" stroke="#A78BFA" strokeWidth={2} fill="url(#fillReach)" />
                <Area type="monotone" dataKey="Engagement" stroke="#FBBF24" strokeWidth={2} fill="url(#fillEngagement)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Engagement Share — donut */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <h3 className="text-[15px] font-bold text-slate-900">Engagement Share</h3>
          <p className="text-[12px] text-slate-500">Active feed distribution</p>
          <div className="relative h-[200px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={donutData} dataKey="value" innerRadius={62} outerRadius={86} paddingAngle={3} stroke="none">
                  {donutData.map((d) => (
                    <Cell key={d.name} fill={d.color} />
                  ))}
                </Pie>
                <Tooltip content={<ChartTooltip />} />
              </PieChart>
            </ResponsiveContainer>
            <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
              <span className="font-heading text-[26px] font-extrabold leading-none text-slate-900">{donutTotal}%</span>
              <span className="mt-1 text-[11px] font-semibold uppercase tracking-wide text-slate-400">Active Feed</span>
            </div>
          </div>
          <div className="mt-3 space-y-2">
            {platformGaugeLegend.map((g) => (
              <div key={g.name} className="flex items-center justify-between text-[12.5px]">
                <span className="inline-flex items-center gap-2 font-medium text-slate-600">
                  <span className="h-2.5 w-2.5 rounded-full" style={{ background: g.color }} />
                  {g.name}
                </span>
                <span className="font-bold text-slate-900">{g.value}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Interaction Volume — bar chart */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:col-span-2">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h3 className="text-[15px] font-bold text-slate-900">Interaction Volume per Period</h3>
              <p className="text-[12px] text-slate-500">Stacked interaction density across weekly periods</p>
            </div>
            <div className="flex items-center gap-3">
              {interactionSeries.map((s) => (
                <span key={s.name} className="inline-flex items-center gap-1.5 text-[11.5px] font-semibold text-slate-600">
                  <span className="h-2 w-2 rounded-full" style={{ background: s.color }} />
                  {s.name}
                </span>
              ))}
            </div>
          </div>
          <div className="h-[240px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={barData} margin={{ top: 6, right: 8, left: -18, bottom: 0 }} barGap={2}>
                <CartesianGrid strokeDasharray="3 3" stroke="#eef2f7" vertical={false} />
                <XAxis dataKey="label" tick={{ fontSize: 11, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
                <Tooltip content={<ChartTooltip />} cursor={{ fill: "#f1f5f9" }} />
                <Bar dataKey="Likes / Direct" fill="#A78BFA" radius={[4, 4, 0, 0]} maxBarSize={22} />
                <Bar dataKey="Comments / Shares" fill="#FBBF24" radius={[4, 4, 0, 0]} maxBarSize={22} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Channel Sources — table */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="mb-3 flex items-center justify-between">
            <h3 className="text-[15px] font-bold text-slate-900">Channel Sources</h3>
            <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-semibold text-slate-500">{momentumTotal}</span>
          </div>
          <div className="space-y-3">
            {topSources.map((s) => {
              const pct = Math.round((s.value / sourceMax) * 100);
              return (
                <div key={s.label}>
                  <div className="mb-1 flex items-center justify-between text-[12.5px]">
                    <span className="font-semibold text-slate-700">{s.label}</span>
                    <span className="font-bold text-slate-900">{s.value.toLocaleString()}</span>
                  </div>
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
                    <div className="h-full rounded-full" style={{ width: `${pct}%`, background: INDIGO }} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}