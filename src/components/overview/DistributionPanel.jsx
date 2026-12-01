import { distribution } from "@/lib/dashboardData";

const COUNTS = { Pinterest: 201, Instagram: 56, Facebook: 59, "Google Business": 52, YouTube: 35, LinkedIn: 5 };

export default function DistributionPanel() {
  const total = 394;
  return (
    <div className="surface h-full p-5">
      <h3 className="font-display text-[16px] font-extrabold tracking-tight text-foreground">Where you show up</h3>
      <p className="text-[12px] text-muted-foreground">Live distribution of {total} published posts</p>
      <div className="mt-5 space-y-4">
        {distribution.map((d) => (
          <div key={d.name}>
            <div className="flex items-center justify-between text-[13px]">
              <span className="font-semibold text-foreground">{d.name}</span>
              <span className="text-muted-foreground">{d.value}% · {COUNTS[d.name] ?? 0} posts</span>
            </div>
            <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-muted">
              <div className="h-full rounded-full" style={{ width: `${d.value}%`, background: d.color }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}