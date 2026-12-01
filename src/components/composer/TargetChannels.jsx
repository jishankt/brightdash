import { Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { composerChannels } from "@/lib/composerData";

export default function TargetChannels({ selected, onToggle }) {
  return (
    <div className="surface p-5 sm:p-6">
      <h2 className="font-display text-[15px] font-extrabold tracking-tight text-brand-ink">Target channels</h2>
      <p className="mt-0.5 text-[12px] text-muted-foreground">Tap to include or exclude a network</p>
      <div className="mt-4 flex flex-wrap gap-2.5">
        {composerChannels.map((c) => {
          const on = selected.has(c.key);
          return (
            <button
              key={c.key}
              onClick={() => onToggle(c.key)}
              className={cn(
                "inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-[12.5px] font-semibold transition-all",
                on
                  ? "border-transparent text-white shadow-sm"
                  : "border-border bg-white text-brand-ink/70 hover:border-brand-tangerine/40"
              )}
              style={on ? { backgroundColor: c.tint } : undefined}
            >
              <span className="grid h-5 w-5 place-items-center rounded-full bg-white/25 text-[9px] font-extrabold">
                {c.mark}
              </span>
              {c.name}
              {on && <Check className="h-3.5 w-3.5" />}
            </button>
          );
        })}
      </div>
    </div>
  );
}