import { useState } from "react";
import { reach } from "@/lib/dashboardData";
import { cn } from "@/lib/utils";

const W = 720;
const H = 220;
const PAD = { top: 16, right: 16, bottom: 28, left: 16 };

const RANGES = ["Hourly", "Daily", "Weekly", "Monthly", "Yearly"];

export default function AudienceActivity() {
  const [range, setRange] = useState("Daily");
  const data = reach;
  const max = Math.max(...data.map((d) => d.reach)) * 1.12;
  const min = Math.min(...data.map((d) => d.reach)) * 0.5;
  const innerW = W - PAD.left - PAD.right;
  const innerH = H - PAD.top - PAD.bottom;
  const x = (i) => PAD.left + (innerW * i) / (data.length - 1);
  const y = (v) => PAD.top + innerH - ((v - min) / (max - min)) * innerH;

  const line = (vals) => {
    const pts = vals.map((v, i) => ({ x: x(i), y: y(v) }));
    let d = `M ${pts[0].x} ${pts[0].y}`;
    for (let i = 1; i < pts.length; i += 1) {
      const mid = (pts[i - 1].x + pts[i].x) / 2;
      d += ` C ${mid} ${pts[i - 1].y}, ${mid} ${pts[i].y}, ${pts[i].x} ${pts[i].y}`;
    }
    return { d, pts };
  };
  const reachLine = line(data.map((d) => d.reach));
  const engLine = line(data.map((d) => d.engagement));
  const base = H - PAD.bottom;
  const area = `${reachLine.d} L ${reachLine.pts.at(-1).x} ${base} L ${reachLine.pts[0].x} ${base} Z`;

  return (
    <div className="rounded-2xl bg-brand-ink p-5 text-white">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="font-display text-[16px] font-extrabold tracking-tight">Audience activity & reach</h3>
          <p className="text-[12px] text-white/55">Last 7 days · multi-channel</p>
        </div>
        <div className="flex gap-1 rounded-full bg-white/10 p-1">
          {RANGES.map((r) => (
            <button
              key={r}
              onClick={() => setRange(r)}
              className={cn(
                "rounded-full px-3 py-1 text-[11.5px] font-semibold transition-colors",
                range === r ? "bg-white text-brand-ink" : "text-white/70 hover:text-white"
              )}
            >
              {r}
            </button>
          ))}
        </div>
      </div>
      <div className="mt-4 flex items-center gap-4 text-[12px]">
        <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-brand-green" /> Reach</span>
        <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-brand-violet" /> Engagement</span>
      </div>
      <svg viewBox={`0 0 ${W} ${H}`} className="mt-2 w-full">
        <defs>
          <linearGradient id="aaFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#10B981" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#10B981" stopOpacity="0" />
          </linearGradient>
        </defs>
        {[0, 1, 2, 3].map((i) => {
          const gy = PAD.top + (innerH * i) / 3;
          return <line key={i} x1={PAD.left} x2={W - PAD.right} y1={gy} y2={gy} stroke="#ffffff" strokeOpacity="0.08" strokeWidth="1" />;
        })}
        <path d={area} fill="url(#aaFill)" />
        <path d={engLine.d} fill="none" stroke="#A78BFA" strokeWidth="2" strokeDasharray="5 6" strokeLinecap="round" opacity="0.85" />
        <path d={reachLine.d} fill="none" stroke="#10B981" strokeWidth="3" strokeLinecap="round" className="chart-line" />
        {data.map((d, i) => (
          <text key={d.label} x={x(i)} y={H - 6} textAnchor={i === 0 ? "start" : i === data.length - 1 ? "end" : "middle"} fontSize="11" fill="rgba(255,255,255,0.5)">
            {d.label}
          </text>
        ))}
      </svg>
    </div>
  );
}