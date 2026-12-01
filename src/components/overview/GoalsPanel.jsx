const MONTHS = ["Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const VALUES = [42, 58, 51, 67, 73, 39];
const PEAK = VALUES.indexOf(Math.max(...VALUES));

const RINGS = [
  { label: "Weekly posting streak", value: 15 },
  { label: "Daily reach goal", value: 70 },
  { label: "Audience growth", value: 85 },
];

function Ring({ value, label, color = "hsl(var(--primary))" }) {
  const r = 26;
  const c = 2 * Math.PI * r;
  const off = c - (value / 100) * c;
  return (
    <div className="flex flex-col items-center gap-2">
      <svg viewBox="0 0 64 64" className="h-16 w-16 -rotate-90">
        <circle cx="32" cy="32" r={r} fill="none" stroke="hsl(var(--muted))" strokeWidth="6" />
        <circle cx="32" cy="32" r={r} fill="none" stroke={color} strokeWidth="6" strokeLinecap="round" strokeDasharray={c} strokeDashoffset={off} />
      </svg>
      <div className="text-center">
        <p className="text-[13px] font-extrabold text-foreground">{value}%</p>
        <p className="text-[10.5px] text-muted-foreground">{label}</p>
      </div>
    </div>
  );
}

const W = 280;
const H = 150;
const PAD = { top: 14, right: 8, bottom: 24, left: 8 };
const MAX = Math.max(...VALUES) * 1.15;
const bw = (W - PAD.left - PAD.right) / MONTHS.length * 0.5;
const slot = (W - PAD.left - PAD.right) / MONTHS.length;

export default function GoalsPanel() {
  const innerH = H - PAD.top - PAD.bottom;
  const y = (v) => PAD.top + innerH * (1 - v / MAX);
  return (
    <div className="surface h-full p-5">
      <h3 className="font-display text-[16px] font-extrabold tracking-tight text-foreground">Publishing goals</h3>
      <p className="text-[12px] text-muted-foreground">Posts published per month</p>

      <svg viewBox={`0 0 ${W} ${H}`} className="mt-3 w-full">
        {MONTHS.map((m, i) => {
          const bx = PAD.left + i * slot + (slot - bw) / 2;
          const by = y(VALUES[i]);
          const isPeak = i === PEAK;
          return (
            <g key={m}>
              <rect x={bx} y={by} width={bw} height={PAD.top + innerH - by} rx="5" fill={isPeak ? "hsl(var(--primary))" : "hsl(var(--muted-foreground) / 0.35)"} />
              {isPeak && <text x={bx + bw / 2} y={by - 6} textAnchor="middle" fontSize="10.5" fontWeight="700" fill="hsl(var(--primary))">{VALUES[i]}</text>}
              <text x={bx + bw / 2} y={H - 6} textAnchor="middle" fontSize="11" fill="hsl(var(--muted-foreground))">{m}</text>
            </g>
          );
        })}
      </svg>

      <div className="mt-4 grid grid-cols-3 gap-2 border-t border-border pt-4">
        {RINGS.map((r) => (
          <Ring key={r.label} value={r.value} label={r.label} />
        ))}
      </div>
    </div>
  );
}