import { channels } from "@/lib/dashboardData";

export default function PlatformCards() {
  return (
    <div>
      <h2 className="mb-3 font-display text-[18px] font-extrabold tracking-tight text-foreground">Connected platforms</h2>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {channels.map((c) => (
          <div key={c.key} className="surface p-5">
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-xl text-white" style={{ background: c.tint }}>
                <span className="text-[12px] font-extrabold">{c.mark}</span>
              </span>
              <div className="min-w-0">
                <p className="truncate text-[14px] font-bold text-foreground">{c.name}</p>
                <p className="truncate text-[12px] text-muted-foreground">{c.handle}</p>
              </div>
            </div>
            <div className="mt-4 grid grid-cols-3 gap-2 border-t border-border pt-3">
              {c.stats.map((s) => (
                <div key={s.label}>
                  <p className="text-[11px] font-medium text-muted-foreground">{s.label}</p>
                  <p className="text-[15px] font-extrabold text-foreground">{s.value}</p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}