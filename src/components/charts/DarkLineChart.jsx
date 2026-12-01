const W = 720;
const H = 220;
const PAD = { top: 18, right: 16, bottom: 28, left: 16 };

export default function DarkLineChart({ title, subtitle, labels, series, badge, rightLabel }) {
  const all = series.flatMap((s) => s.data);
  const max = Math.max(...all) * 1.15;
  const min = Math.min(...all) * 0.4;
  const innerW = W - PAD.left - PAD.right;
  const innerH = H - PAD.top - PAD.bottom;
  const x = (i) => PAD.left + (innerW * i) / (labels.length - 1);
  const y = (v) => PAD.top + innerH - ((v - min) / (max - min)) * innerH;

  const line = (vals) => {
    const pts = vals.map((v, i) => ({ x: x(i), y: y(v) }));
    let d = `M ${pts[0].x} ${pts[0].y}`;
    for (let i = 1; i < pts.length; i += 1) {
      const mid = (pts[i - 1].x + pts[i].x) / 2;
      d += ` C ${mid} ${pts[i - 1].y}, ${mid} ${pts[i].y}, ${pts[i].x} ${pts[i].y}`;
    }
    return d;
  };

  return (
    <div className="surface p-5">
      <div className="flex items-center justify-between gap-2">
        <div>
          <h3 className="font-heading text-[15px] font-extrabold tracking-tight text-foreground">{title}</h3>
          {subtitle ? <p className="text-[11.5px] text-muted-foreground">{subtitle}</p> : null}
        </div>
        {badge ? <span className="shrink-0 rounded-full bg-muted px-2.5 py-1 text-[10.5px] font-semibold text-muted-foreground">{badge}</span> : null}
      </div>
      {rightLabel ? <p className="mt-2 text-right font-heading text-[18px] font-extrabold text-foreground">{rightLabel}</p> : null}
      <div className="mt-3 flex flex-wrap items-center gap-4">
        {series.map((s) => (
          <span key={s.name} className="flex items-center gap-1.5 text-[11.5px] text-foreground/75">
            <span className="h-2 w-2 rounded-full" style={{ background: s.color }} /> {s.name}
          </span>
        ))}
      </div>
      <svg viewBox={`0 0 ${W} ${H}`} className="mt-2 w-full">
        {[0, 1, 2, 3].map((i) => {
          const gy = PAD.top + (innerH * i) / 3;
          return <line key={i} x1={PAD.left} x2={W - PAD.right} y1={gy} y2={gy} style={{ stroke: "hsl(var(--border))" }} />;
        })}
        {series.map((s) => (
          <path
            key={s.name}
            d={line(s.data)}
            fill="none"
            stroke={s.color}
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeDasharray={s.dashed ? "5 6" : undefined}
            opacity={s.dashed ? 0.7 : 1}
            className="chart-line"
          />
        ))}
        {labels.map((l, i) => (
          <text
            key={l + i}
            x={x(i)}
            y={H - 6}
            textAnchor={i === 0 ? "start" : i === labels.length - 1 ? "end" : "middle"}
            fontSize="10.5"
            style={{ fill: "hsl(var(--muted-foreground))" }}
          >
            {l}
          </text>
        ))}
      </svg>
    </div>
  );
}