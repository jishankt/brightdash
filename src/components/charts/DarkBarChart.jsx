const W = 720;
const H = 220;
const PAD = { top: 20, right: 16, bottom: 28, left: 16 };

export default function DarkBarChart({ title, subtitle, labels, series, badge }) {
  const max = Math.max(...labels.map((_, i) => series.reduce((s, ser) => s + ser.data[i], 0))) * 1.1;
  const innerW = W - PAD.left - PAD.right;
  const innerH = H - PAD.top - PAD.bottom;
  const slot = innerW / labels.length;
  const bw = slot * 0.5;

  return (
    <div className="rounded-2xl bg-brand-ink p-5 text-white">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="font-display text-[15px] font-extrabold tracking-tight">{title}</h3>
          {subtitle ? <p className="text-[11.5px] text-white/50">{subtitle}</p> : null}
        </div>
        {badge ? <span className="rounded-full bg-white/10 px-2.5 py-1 text-[10.5px] font-semibold text-white/70">{badge}</span> : null}
      </div>
      <div className="mt-3 flex items-center gap-4">
        {series.map((s) => (
          <span key={s.name} className="flex items-center gap-1.5 text-[11.5px] text-white/75">
            <span className="h-2 w-2 rounded-full" style={{ background: s.color }} /> {s.name}
          </span>
        ))}
      </div>
      <svg viewBox={`0 0 ${W} ${H}`} className="mt-2 w-full">
        {[0, 1, 2, 3].map((i) => {
          const gy = PAD.top + (innerH * i) / 3;
          return <line key={i} x1={PAD.left} x2={W - PAD.right} y1={gy} y2={gy} stroke="#ffffff" strokeOpacity="0.07" />;
        })}
        {labels.map((l, i) => {
          let acc = 0;
          const cx = PAD.left + slot * i + slot / 2;
          return (
            <g key={l + i}>
              {series.map((s) => {
                const h = (s.data[i] / max) * innerH;
                acc += h;
                return <rect key={s.name} x={cx - bw / 2} y={PAD.top + innerH - acc} width={bw} height={h} rx="3" fill={s.color} />;
              })}
              <text x={cx} y={H - 6} textAnchor="middle" fontSize="10.5" fill="rgba(255,255,255,0.45)">
                {l}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}