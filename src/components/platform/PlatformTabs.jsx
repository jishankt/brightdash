import { Link } from "@tanstack/react-router";
import { ArrowLeft, Plus } from "lucide-react";
import { cn } from "@/lib/utils";
import { composeColor } from "@/lib/platformData";

const TABS = [
  { key: "overview", name: "Overview", to: "/overview" },
  { key: "facebook", name: "Facebook" },
  { key: "instagram", name: "Instagram" },
  { key: "linkedin", name: "LinkedIn" },
  { key: "google", name: "Google Business" },
  { key: "youtube", name: "YouTube" },
  { key: "pinterest", name: "Pinterest" },
];

export default function PlatformTabs({ active, onChange }) {
  const color = composeColor[active] ?? "#6D28D9";
  return (
    <div className="flex flex-wrap items-center gap-2">
      <div className="flex flex-wrap items-center gap-1.5">
        <Link
          to="/overview"
          className="inline-flex items-center gap-1 rounded-full border border-border bg-white px-3 py-1.5 text-[12.5px] font-semibold text-muted-foreground hover:text-brand-ink"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Overview
        </Link>
        {TABS.slice(1).map((t) => (
          <button
            key={t.key}
            onClick={() => onChange(t.key)}
            className={cn(
              "rounded-full px-3.5 py-1.5 text-[12.5px] font-semibold transition-colors",
              active === t.key ? "bg-brand-violet text-white" : "border border-border bg-white text-muted-foreground hover:text-brand-ink"
            )}
          >
            {t.name}
          </button>
        ))}
      </div>
      <button
        className="ml-auto inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-[13px] font-bold text-white"
        style={{ background: color }}
      >
        <Plus className="h-4 w-4" /> Compose for {active}
      </button>
    </div>
  );
}