import { useState } from "react";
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
const DONUT_COLORS = ["#7fe3c2", "#8fc4f7", "#b9a5f5", "#fdd77a"];
const SERIES = [
  { name: "Impressions", color: "#5aa7f2" },
  { name: "Reach", color: "#a78bfa" },
  { name: "Engagement", color: "#fbbf24" },
];

function Tip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-xl border border-[#e6ebf8] bg-white px-3 py-2 shadow-lg">
      {label && <p className="mb-1 text-[11px] font-semibold text-[#8088ad]">{label}</p>}
      {payload.map((p) => (
        <p key={p.name} className="flex items-center gap-1.5 text-[12px] font-semibold text-[#25284a]">
          <span className="h-2 w-2 rounded-full" style={{ background: p.color || p.fill }} />
          {p.name}: {p.value.toLocaleString()}
        </p>
      ))}
    </div>
  );
}

export default function PerformanceEngine({ trajectoryLabels = trajectoryLabelsDay }) {
  const [range, setRange] = useState("Daily");

  const areaData = trajectoryLabels.map((l, i) => ({
    label: l,
    Impressions: trajectorySeries[0].data[i],
    Reach: trajectorySeries[1].data[i],
    Engagement: trajectorySeries[2].data[i],
  }));
  const donut = platformGaugeLegend.map((g, i) => ({
    name: g.name,
    value: parseInt(g.value),
    color: DONUT_COLORS[i % DONUT_COLORS.length],
  }));
  const dTotal = donut.reduce((s, d) => s + d.value, 0);
  const barData = interactionLabels.map((l, i) => ({
    label: l,
    "Likes / Direct": interactionSeries[0].data[i],
    "Comments / Shares": interactionSeries[1].data[i],
  }));
  const sources = momentumLabels
    .map((l, i) => ({ label: l, value: momentumData[i] }))
    .sort((a, b) => b.value - a.value)
    .slice(0, 5);
  const sMax = Math.max(...sources.map((s) => s.value));

  return (
    <>
      <div className="ar-rise ar-d5 flex flex-wrap items-end justify-between gap-5">
        <div>
          <h2 className="font-heading text-[34px] font-extrabold tracking-tight text-[#25284a] sm:text-[38px]">Dynamic Performance Engine</h2>
          <p className="mt-2 text-[14px] text-[#5d6488]">Live real-time telemetry from connected platform feeds & audience interactions</p>
        </div>
        <div className="ar-tog">
          {RANGES.map((r) => (
            <button key={r} onClick={() => setRange(r)} className={`ar-btn ar-tg ${range === r ? "ar-tg-on" : ""}`}>
              {r}
            </button>
          ))}
        </div>
      </div>

      <div className="ar-rise ar-d6 grid gap-6 lg:grid-cols-[2fr_1fr]">
        {/* Reach & Engagement Trajectory */}
        <div className="ar-card">
          <div className="mb-4 flex flex-wrap items-start justify-between gap-4">
            <div>
              <h3 className="font-heading text-[20px] font-extrabold text-[#25284a]">Reach & Engagement Trajectory</h3>
              <p className="mt-1 text-[13px] text-[#5d6488]">Synchronized telemetry across reach, impressions & engagement</p>
            </div>
            <div className="flex flex-wrap gap-4">
              {SERIES.map((s) => (
                <span key={s.name} className="inline-flex items-center gap-1.5 text-[12.5px] font-bold text-[#4a5080]">
                  <b className="h-2.5 w-2.5 rounded-full" style={{ background: s.color }} />
                  {s.name}
                </span>
              ))}
            </div>
          </div>
          <div className="h-[260px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={areaData} margin={{ top: 6, right: 8, left: 8, bottom: 0 }}>
                <defs>
                  <linearGradient id="arFillA" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#5aa7f2" stopOpacity={0.4} />
                    <stop offset="100%" stopColor="#5aa7f2" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="arFillB" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#a78bfa" stopOpacity={0.4} />
                    <stop offset="100%" stopColor="#a78bfa" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="arFillC" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#fbbf24" stopOpacity={0.4} />
                    <stop offset="100%" stopColor="#fbbf24" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid stroke="#e8ecf8" strokeDasharray="4 5" vertical={false} />
                <XAxis dataKey="label" tick={false} axisLine={false} tickLine={false} />
                <YAxis tick={false} axisLine={false} tickLine={false} />
                <Tooltip content={<Tip />} />
                <Area type="monotone" dataKey="Impressions" stroke="#5aa7f2" strokeWidth={3.5} fill="url(#arFillA)" />
                <Area type="monotone" dataKey="Reach" stroke="#a78bfa" strokeWidth={3.5} fill="url(#arFillB)" />
                <Area type="monotone" dataKey="Engagement" stroke="#fbbf24" strokeWidth={3.5} fill="url(#arFillC)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Engagement Share — donut */}
        <div className="ar-card">
          <h3 className="font-heading text-[20px] font-extrabold text-[#25284a]">Engagement Share</h3>
          <p className="mt-1 text-[13px] text-[#5d6488]">Active feed distribution</p>
          <div className="ar-don">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={donut} dataKey="value" innerRadius={70} outerRadius={95} paddingAngle={4} stroke="none">
                  {donut.map((d) => (
                    <Cell key={d.name} fill={d.color} />
                  ))}
                </Pie>
                <Tooltip content={<Tip />} />
              </PieChart>
            </ResponsiveContainer>
            <div className="ar-dc">
              <strong className="font-heading text-[#25284a]">{dTotal}%</strong>
              <em>Active Feed</em>
            </div>
          </div>
          <div>
            {platformGaugeLegend.map((g, i) => (
              <div key={g.name} className="ar-lr">
                <span>
                  <b className="c" style={{ background: DONUT_COLORS[i] }} />
                  {g.name}
                </span>
                <strong>{g.value}%</strong>
              </div>
            ))}
          </div>
        </div>

        {/* Interaction Volume — bar chart */}
        <div className="ar-card">
          <div className="mb-4 flex flex-wrap items-start justify-between gap-4">
            <div>
              <h3 className="font-heading text-[20px] font-extrabold text-[#25284a]">Interaction Volume per Period</h3>
              <p className="mt-1 text-[13px] text-[#5d6488]">Stacked interaction density across weekly periods</p>
            </div>
            <div className="flex flex-wrap gap-4">
              <span className="inline-flex items-center gap-1.5 text-[12.5px] font-bold text-[#4a5080]">
                <b className="h-2.5 w-2.5 rounded-full" style={{ background: "#b9a5f5" }} />Likes / Direct
              </span>
              <span className="inline-flex items-center gap-1.5 text-[12.5px] font-bold text-[#4a5080]">
                <b className="h-2.5 w-2.5 rounded-full" style={{ background: "#fdd77a" }} />Comments / Shares
              </span>
            </div>
          </div>
          <div className="h-[240px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={barData} barGap={2} margin={{ top: 6, right: 8, left: 8, bottom: 0 }}>
                <CartesianGrid stroke="#e8ecf8" strokeDasharray="4 5" vertical={false} />
                <XAxis dataKey="label" tick={false} axisLine={false} tickLine={false} />
                <YAxis tick={false} axisLine={false} tickLine={false} />
                <Tooltip content={<Tip />} cursor={{ fill: "#f3f6ff" }} />
                <Bar dataKey="Likes / Direct" fill="#b9a5f5" radius={8} maxBarSize={34} />
                <Bar dataKey="Comments / Shares" fill="#fdd77a" radius={8} maxBarSize={34} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Channel Sources */}
        <div className="ar-card">
          <div className="mb-3.5 flex items-center justify-between">
            <h3 className="font-heading text-[20px] font-extrabold text-[#25284a]">Channel Sources</h3>
            <span className="ar-badge">{momentumTotal}</span>
          </div>
          <div className="ar-src">
            {sources.map((s) => {
              const pct = Math.round((s.value / sMax) * 100);
              return (
                <div key={s.label} className="ar-sr">
                  <div className="h">
                    <span>{s.label}</span>
                    <strong>{s.value.toLocaleString()}</strong>
                  </div>
                  <div className="ar-bar">
                    <div style={{ width: `${pct}%` }} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </>
  );
}