import { useState } from "react";
import { reach } from "@/lib/dashboardData";
import { ChevronDown } from "lucide-react";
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
  const peakI = data.reduce((acc, d, i) => (d.reach > data[acc].reach ? i : acc), 0);

  return (
    <div className="surface h-full p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="font-display text-[16px] font-extrabold tracking-tight text-foreground">Audience activity & reach</h3>
          <p className="text-[12px] text-muted-foreground">Last 7 days · multi-channel</p>
        </div>
        <div className="flex items-center gap-2">
          <button className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3 py-1.5 text-[12px] font-semibold text-foreground hover:bg-muted">
            {range} <ChevronDown className="h-3.5 w-3.5 text-muted-foreground" />
          </button>
        </div>
      </div>
      <div className="mt-4 flex items-center gap-4 text-[12px]">
        <span className="flex items-center gap-1.5 text-muted-foreground"><span className="h-2 w-2 rounded-full bg-brand-green" /> Reach</span>
        <span className="flex items-center gap-1.5 text-muted-foreground"><span className="h-2 w-2 rounded-full bg-brand-violet" /> Engagement</span>
      </div>
      <svg viewBox={`0 0 ${W} ${H}`} className="mt-2 w-full">
        <defs>
          <linearGradient id="aaFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#6D28D9" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#6D28D9" stopOpacity="0" />
          </linearGradient>
        </defs>
        {[0, 1, 2, 3].map((i) => {
          const gy = PAD.top + (innerH * i) / 3;
          return <line key={i} x1={PAD.left} x2={W - PAD.right} y1={gy} y2={gy} stroke="hsl(var(--border))" strokeWidth="1" />;
        })}
        <path d={area} fill="url(#aaFill)" />
        <path d={engLine.d} fill="none" stroke="#A78BFA" strokeWidth="2" strokeDasharray="5 6" strokeLinecap="round" opacity="0.85" />
        <path d={reachLine.d} fill="none" stroke="#6D28D9" strokeWidth="3" strokeLinecap="round" className="chart-line" />
        {reachLine.pts[peakI] && (
          <circle cx={reachLine.pts[peakI].x} cy={reachLine.pts[peakI].y} r="5" fill="#6D28D9" stroke="#fff" strokeWidth="2.5" />
        )}
        {data.map((d, i) => (
          <text key={d.label} x={x(i)} y={H - 6} textAnchor={i === 0 ? "start" : i === data.length - 1 ? "end" : "middle"} fontSize="11" fill="hsl(var(--muted-foreground))">
            {d.label}
          </text>
        ))}
      </svg>
    </div>
  );
}