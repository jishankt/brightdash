import { ArrowUpRight, TrendingUp } from "lucide-react";
import { ResponsiveContainer, AreaChart, Area } from "recharts";
import { platformMetrics } from "@/lib/platformData";

const INDIGO = "#4f46e5";

// deterministic mini sparkline per metric index
const SPARKS = [
  [12, 18, 14, 22, 19, 26, 30, 28, 34, 38],
  [30, 28, 26, 24, 22, 20, 18, 16, 14, 12],
  [10, 14, 12, 18, 16, 22, 20, 26, 24, 30],
  [20, 22, 19, 24, 21, 26, 23, 28, 25, 32],
];

export default function PlatformMetrics({ platform }) {
  const metrics = platformMetrics[platform] ?? platformMetrics.instagram;
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {metrics.map((m, i) => {
        const up = i % 3 !== 1;
        const spark = SPARKS[i % SPARKS.length];
        const sparkColor = up ? "#10b981" : "#ef4444";
        const gradId = `spark-${i}`;
        const data = spark.map((v, idx) => ({ idx, v }));
        return (
          <div key={m.label} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wide text-slate-400">{m.label}</p>
                <p className="mt-2 font-heading text-[26px] font-extrabold leading-none text-slate-900">{m.value}</p>
              </div>
              <span
                className="inline-flex items-center gap-1 rounded-full px-2 py-1 text-[11px] font-bold"
                style={{
                  background: up ? "rgba(16,185,129,0.10)" : "rgba(239,68,68,0.10)",
                  color: sparkColor,
                }}
              >
                {up ? <TrendingUp className="h-3 w-3" /> : <TrendingUp className="h-3 w-3 rotate-180" />}
                {up ? "+" : "-"}{(i + 4) * 3}%
              </span>
            </div>
            <div className="mt-3 h-10">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={data} margin={{ top: 2, right: 0, left: 0, bottom: 0 }}>
                  <defs>
                    <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor={sparkColor} stopOpacity={0.3} />
                      <stop offset="100%" stopColor={sparkColor} stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <Area type="monotone" dataKey="v" stroke={sparkColor} strokeWidth={2} fill={`url(#${gradId})`} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
            <p className="mt-2 inline-flex items-center gap-1 text-[11.5px] font-medium" style={{ color: INDIGO }}>
              {m.note} <ArrowUpRight className="h-3 w-3" />
            </p>
          </div>
        );
      })}
    </div>
  );
}