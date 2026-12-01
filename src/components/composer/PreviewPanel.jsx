import { useState } from "react";
import { BadgeCheck, Phone } from "lucide-react";
import { cn } from "@/lib/utils";
import { previewTabs, workspace } from "@/lib/dashboardData";

export default function PreviewPanel({ text }) {
  const [active, setActive] = useState("google");
  const body = text.trim() || "Your post preview will appear here. Start typing in the composer to see how it lands on each channel.";

  return (
    <section className="surface p-5">
      <div className="flex flex-wrap gap-1.5">
        {previewTabs.map((t) => (
          <button
            key={t.key}
            onClick={() => setActive(t.key)}
            className={cn(
              "rounded-full px-3 py-1.5 text-[12px] font-semibold transition-colors",
              active === t.key ? "bg-brand-violet text-white" : "bg-muted text-brand-ink/70 hover:bg-muted/70"
            )}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="mt-4 rounded-2xl border border-border bg-white p-5">
        <div className="flex items-center gap-2">
          <span className="grid h-10 w-10 place-items-center rounded-full bg-brand-violet text-[12px] font-bold text-white">
            {workspace.initials}
          </span>
          <div>
            <p className="flex items-center gap-1 text-[13px] font-bold text-brand-ink">
              {workspace.name} Private Limited
              <BadgeCheck className="h-4 w-4 text-brand-violet" />
            </p>
            <p className="text-[11.5px] text-muted-foreground">
              on Google · What's new · Just now
            </p>
          </div>
        </div>
        <p className="mt-3 whitespace-pre-wrap text-[13.5px] leading-relaxed text-brand-ink/80">{body}</p>
        <div className="mt-4">
          <button className="inline-flex items-center gap-1.5 rounded-full bg-[#1A73E8] px-4 py-2 text-[12.5px] font-bold text-white">
            <Phone className="h-3.5 w-3.5" /> Call now
          </button>
        </div>
        <p className="mt-4 text-[11px] text-muted-foreground">
          Live on Google Search Knowledge Panel & Google Maps · Dials: {workspace.phone} · Verified profile
        </p>
      </div>
    </section>
  );
}