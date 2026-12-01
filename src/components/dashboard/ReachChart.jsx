const W = 760;
const H = 240;
const PAD = { top: 18, right: 14, bottom: 26, left: 14 };

export default function ReachChart({ data }) {
  const reach = data.map((d) => d.reach);
  const eng = data.map((d) => d.engagement);
  const max = Math.max(...reach) * 1.12;
  const min = Math.min(...reach) * 0.5;
  const innerW = W - PAD.left - PAD.right;
  const innerH = H - PAD.top - PAD.bottom;
  const x = (i) => PAD.left + (innerW * i) / (data.length - 1);
  const y = (v) => PAD.top + innerH - ((v - min) / (max - min)) * innerH;

  const buildLine = (vals) => {
    const pts = vals.map((v, i) => ({ x: x(i), y: y(v) }));
    let line = `M ${pts[0].x} ${pts[0].y}`;
    for (let i = 1; i < pts.length; i += 1) {
      const prev = pts[i - 1];
      const cur = pts[i];
      const mid = (prev.x + cur.x) / 2;
      line += ` C ${mid} ${prev.y}, ${mid} ${cur.y}, ${cur.x} ${cur.y}`;
    }
    return { line, pts };
  };

  const reachPath = buildLine(reach);
  const engPath = buildLine(eng);
  const base = H - PAD.bottom;
  const area = `${reachPath.line} L ${reachPath.pts[reachPath.pts.length - 1].x} ${base} L ${reachPath.pts[0].x} ${base} Z`;
  const last = reachPath.pts[reachPath.pts.length - 1];

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full" role="img" aria-label="Reach over the last seven days">
      <defs>
        <linearGradient id="reachFill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#10B981" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#10B981" stopOpacity="0" />
        </linearGradient>
      </defs>

      {[0, 1, 2, 3].map((i) => {
        const gy = PAD.top + (innerH * i) / 3;
        return (
          <line key={i} x1={PAD.left} x2={W - PAD.right} y1={gy} y2={gy} stroke="#ECE7F6" strokeWidth="1" strokeDasharray="3 7" />
        );
      })}

      <path d={area} fill="url(#reachFill)" />
      <path d={engPath.line} fill="none" stroke="#6D28D9" strokeWidth="2" strokeDasharray="5 6" strokeLinecap="round" opacity="0.7" />
      <path d={reachPath.line} fill="none" stroke="#10B981" strokeWidth="3" strokeLinecap="round" className="chart-line" />
      <circle cx={last.x} cy={last.y} r="9" fill="#10B981" fillOpacity="0.16" />
      <circle cx={last.x} cy={last.y} r="4.5" fill="#10B981" stroke="#fff" strokeWidth="2.5" />

      {data.map((d, i) => (
        <text
          key={d.label}
          x={x(i)}
          y={H - 6}
          textAnchor={i === 0 ? "start" : i === data.length - 1 ? "end" : "middle"}
          fontSize="11"
          fill="#9aa3b2"
        >
          {d.label}
        </text>
      ))}
    </svg>
  );
}