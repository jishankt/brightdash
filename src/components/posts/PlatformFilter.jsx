import { cn } from "@/lib/utils";
import { platformFilters } from "@/lib/pagesData";

export default function PlatformFilter({ active, onSelect }) {
  return (
    <div className="flex flex-wrap gap-2">
      {platformFilters.map((p) => {
        const on = active === p.label;
        return (
          <button
            key={p.label}
            onClick={() => onSelect(p.label)}
            className={cn(
              "inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-[12.5px] font-semibold transition-all",
              on ? "border-transparent text-white" : "border-border bg-white text-brand-ink/70 hover:bg-muted"
            )}
            style={on ? { backgroundColor: p.tint } : undefined}
          >
            <span className="h-2 w-2 rounded-full" style={{ backgroundColor: on ? "rgba(255,255,255,0.7)" : p.tint }} />
            {p.label}
            <span
              className={cn(
                "rounded-full px-1.5 text-[10.5px] font-bold",
                on ? "bg-white/25 text-white" : "bg-muted text-brand-ink/60"
              )}
            >
              {p.count}
            </span>
          </button>
        );
      })}
    </div>
  );
}