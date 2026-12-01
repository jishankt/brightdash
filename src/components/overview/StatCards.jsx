const STATS = [
  { label: "Published posts", value: "394", sub: "Targets completed", progress: 70, bar: "bg-primary" },
  { label: "Connected channels", value: "6/6", sub: "Synced 2 min ago", progress: 100, bar: "bg-chart-4" },
  { label: "Monthly target", value: "100%", sub: "Goal reached", progress: 100, bar: "bg-destructive" },
];

export default function StatCards() {
  return (
    <div className="grid gap-4 md:grid-cols-3">
      {STATS.map((s) => (
        <div key={s.label} className="surface p-5">
          <p className="text-[12.5px] font-semibold text-muted-foreground">{s.label}</p>
          <p className="mt-2 font-display text-[30px] font-extrabold leading-none text-foreground">{s.value}</p>
          <p className="mt-2 text-[12px] text-muted-foreground">{s.sub}</p>
          <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-muted">
            <div className={`h-full rounded-full ${s.bar}`} style={{ width: `${s.progress}%` }} />
          </div>
        </div>
      ))}
    </div>
  );
}