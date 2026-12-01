import { contentStructure, contentMeta } from "@/lib/platformData";

export default function ContentStructure() {
  return (
    <div className="surface p-5">
      <h3 className="font-display text-[16px] font-extrabold tracking-tight text-brand-ink">Content Structure</h3>
      <p className="text-[12px] text-muted-foreground">Length and automation dynamics</p>
      <div className="mt-5 space-y-4">
        {contentStructure.map((c) => (
          <div key={c.label}>
            <div className="flex items-center justify-between text-[12.5px]">
              <span className="font-semibold text-brand-ink">{c.label}</span>
              <span className="text-muted-foreground">{c.count} posts</span>
            </div>
            <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-muted">
              <div className="h-full rounded-full" style={{ width: `${(c.count / c.total) * 100}%`, background: c.color }} />
            </div>
          </div>
        ))}
      </div>
      <div className="mt-5 grid grid-cols-3 gap-3 border-t border-border pt-4 text-center">
        {contentMeta.map((m) => (
          <div key={m.label}>
            <p className="text-[10.5px] font-bold uppercase tracking-wide text-muted-foreground">{m.label}</p>
            <p className="mt-1 font-display text-[18px] font-extrabold text-brand-ink">{m.value}</p>
          </div>
        ))}
      </div>
    </div>
  );
}