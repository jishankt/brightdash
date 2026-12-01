import { useState } from "react";
import { cn } from "@/lib/utils";
import { autopilotTones } from "@/lib/pagesData";

export default function AuthoringTone() {
  const [sel, setSel] = useState("thought");
  return (
    <section className="surface p-5 sm:p-6">
      <h2 className="font-display text-[15px] font-extrabold tracking-tight text-brand-ink">Authoring Tone</h2>
      <p className="text-[12px] text-muted-foreground">Pick the voice autopilot writes in</p>
      <div className="mt-4 space-y-2.5">
        {autopilotTones.map((t) => (
          <button
            key={t.key}
            onClick={() => setSel(t.key)}
            className={cn(
              "w-full rounded-xl border p-3.5 text-left transition-all",
              sel === t.key
                ? "border-brand-tangerine bg-brand-mint/60 ring-2 ring-brand-tangerine/20"
                : "border-border bg-white hover:bg-muted"
            )}
          >
            <p className="text-[13px] font-bold text-brand-ink">{t.title}</p>
            <p className="mt-0.5 text-[11.5px] text-muted-foreground">{t.desc}</p>
          </button>
        ))}
      </div>
    </section>
  );
}