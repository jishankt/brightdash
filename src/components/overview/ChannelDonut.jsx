import { distribution } from "@/lib/dashboardData";

const SIZE = 160;
const R = 64;
const STROKE = 22;
const C = 2 * Math.PI * R;

export default function ChannelDonut() {
  const total = distribution.reduce((s, d) => s + d.value, 0);
  let cumulative = 0;
  return (
    <div className="surface h-full p-5">
      <h3 className="font-display text-[16px] font-extrabold tracking-tight text-foreground">Channel mix</h3>
      <p className="text-[12px] text-muted-foreground">Where your posts go live</p>
      <div className="mt-4 flex items-center justify-center">
        <div className="relative">
          <svg viewBox={`0 0 ${SIZE} ${SIZE}`} className="h-40 w-40 -rotate-90">
            <circle cx={SIZE / 2} cy={SIZE / 2} r={R} fill="none" stroke="hsl(var(--muted))" strokeWidth={STROKE} />
            {distribution.map((d) => {
              const frac = d.value / total;
              const dash = frac * C;
              const seg = (
                <circle
                  key={d.name}
                  cx={SIZE / 2}
                  cy={SIZE / 2}
                  r={R}
                  fill="none"
                  stroke={d.color}
                  strokeWidth={STROKE}
                  strokeDasharray={`${dash} ${C - dash}`}
                  strokeDashoffset={-cumulative}
                />
              );
              cumulative += dash;
              return seg;
            })}
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="font-display text-[22px] font-extrabold leading-none text-foreground">394</span>
            <span className="text-[11px] text-muted-foreground">posts</span>
          </div>
        </div>
      </div>
      <div className="mt-4 grid grid-cols-2 gap-2">
        {distribution.map((d) => (
          <span key={d.name} className="flex items-center gap-1.5 text-[11.5px] text-muted-foreground">
            <span className="h-2 w-2 rounded-full" style={{ background: d.color }} /> {d.name} · {d.value}%
          </span>
        ))}
      </div>
    </div>
  );
}