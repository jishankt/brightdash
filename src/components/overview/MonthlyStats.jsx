const WEEKS = ["Week 1", "Week 2", "Week 3", "Week 4"];
const DATA = [
  { reach: 3200, engagement: 1200, posts: 18 },
  { reach: 2800, engagement: 1100, posts: 22 },
  { reach: 3600, engagement: 1500, posts: 26 },
  { reach: 4100, engagement: 1800, posts: 30 },
];
const SERIES = [
  { key: "reach", label: "Reach", color: "hsl(var(--primary))" },
  { key: "engagement", label: "Engagement", color: "hsl(var(--chart-3))" },
  { key: "posts", label: "Posts", color: "hsl(var(--chart-4))" },
];

const W = 660;
const H = 240;
const PAD = { top: 18, right: 12, bottom: 28, left: 12 };
const MAX = 4500;
const groupW = (W - PAD.left - PAD.right) / DATA.length;
const barW = 15;
const gap = 5;
const seriesW = SERIES.length * barW + (SERIES.length - 1) * gap;
const innerH = H - PAD.top - PAD.bottom;

export default function MonthlyStats() {
  const y = (v) => PAD.top + innerH * (1 - v / MAX);
  return (
    <div className="surface h-full p-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="font-display text-[16px] font-extrabold tracking-tight text-foreground">Monthly activity</h3>
          <p className="text-[12px] text-muted-foreground">Last 4 weeks · multi-channel</p>
        </div>
        <div className="flex flex-wrap items-center gap-2 text-[12px]">
          <span className="font-display text-[15px] font-extrabold text-foreground">13.7K</span>
          <span className="text-muted-foreground">total reach</span>
        </div>
      </div>

      <div className="mt-3 flex flex-wrap gap-4 text-[12px]">
        {SERIES.map((s) => (
          <span key={s.key} className="flex items-center gap-1.5 text-muted-foreground">
            <span className="h-2 w-2 rounded-full" style={{ background: s.color }} /> {s.label}
          </span>
        ))}
      </div>

      <svg viewBox={`0 0 ${W} ${H}`} className="mt-3 w-full">
        {[0, 0.25, 0.5, 0.75, 1].map((f, i) => {
          const gy = PAD.top + innerH * f;
          return <line key={i} x1={PAD.left} x2={W - PAD.right} y1={gy} y2={gy} stroke="hsl(var(--border))" strokeWidth="1" />;
        })}
        {DATA.map((d, gi) => {
          const startX = PAD.left + gi * groupW + (groupW - seriesW) / 2;
          return (
            <g key={gi}>
              {SERIES.map((s, si) => {
                const v = d[s.key];
                const bx = startX + si * (barW + gap);
                const by = y(v);
                return (
                  <rect key={s.key} x={bx} y={by} width={barW} height={PAD.top + innerH - by} rx="4" fill={s.color} opacity={gi === DATA.length - 1 ? 1 : 0.82} />
                );
              })}
              <text x={PAD.left + gi * groupW + groupW / 2} y={H - 8} textAnchor="middle" fontSize="11" fill="hsl(var(--muted-foreground))">
                {WEEKS[gi]}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}