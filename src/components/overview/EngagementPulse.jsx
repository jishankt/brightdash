import { reach } from "@/lib/dashboardData";

const W = 320;
const H = 150;
const PAD = { top: 16, right: 12, bottom: 24, left: 12 };
const innerW = W - PAD.left - PAD.right;
const innerH = H - PAD.top - PAD.bottom;

export default function EngagementPulse() {
  const data = reach;
  const max = Math.max(...data.map((d) => d.reach)) * 1.12;
  const min = Math.min(...data.map((d) => d.reach)) * 0.5;
  const x = (i) => PAD.left + (innerW * i) / (data.length - 1);
  const y = (v) => PAD.top + innerH - ((v - min) / (max - min)) * innerH;

  const pts = data.map((d, i) => ({ x: x(i), y: y(d.reach) }));
  let d = `M ${pts[0].x} ${pts[0].y}`;
  for (let i = 1; i < pts.length; i += 1) {
    const mid = (pts[i - 1].x + pts[i].x) / 2;
    d += ` C ${mid} ${pts[i - 1].y}, ${mid} ${pts[i].y}, ${pts[i].x} ${pts[i].y}`;
  }
  const base = H - PAD.bottom;
  const area = `${d} L ${pts.at(-1).x} ${base} L ${pts[0].x} ${base} Z`;
  const avg = Math.round(data.reduce((s, p) => s + p.reach, 0) / data.length);
  const peakI = data.reduce((acc, p, i) => (p.reach > data[acc].reach ? i : acc), 0);

  return (
    <div className="surface h-full p-5">
      <h3 className="font-display text-[16px] font-extrabold tracking-tight text-foreground">Reach pulse</h3>
      <p className="text-[12px] text-muted-foreground">Last 7 days</p>
      <div className="mt-3 flex items-end gap-2">
        <span className="font-display text-[26px] font-extrabold leading-none text-foreground">{avg.toLocaleString()}</span>
        <span className="pb-1 text-[12px] text-muted-foreground">avg reach</span>
      </div>
      <svg viewBox={`0 0 ${W} ${H}`} className="mt-2 w-full">
        <defs>
          <linearGradient id="epFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity="0.18" />
            <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d={area} fill="url(#epFill)" />
        <path d={d} fill="none" stroke="hsl(var(--primary))" strokeWidth="2.5" strokeLinecap="round" className="chart-line" />
        <circle cx={pts[peakI].x} cy={pts[peakI].y} r="4" fill="hsl(var(--primary))" stroke="#fff" strokeWidth="2" />
        {data.map((p, i) => (
          <text key={p.label} x={x(i)} y={H - 6} textAnchor={i === 0 ? "start" : i === data.length - 1 ? "end" : "middle"} fontSize="10" fill="hsl(var(--muted-foreground))">
            {p.label.split(" ")[0]}
          </text>
        ))}
      </svg>
    </div>
  );
}