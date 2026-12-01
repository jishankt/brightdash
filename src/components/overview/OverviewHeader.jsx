import { useState } from "react";
import { Plus } from "lucide-react";
import { cn } from "@/lib/utils";

const TABS = ["Overview", "Reports", "Analytics"];

export default function OverviewHeader() {
  const [tab, setTab] = useState("Overview");
  return (
    <div className="flex flex-wrap items-start justify-between gap-4">
      <div>
        <h1 className="font-display text-[28px] font-extrabold tracking-tight text-foreground sm:text-[32px]">Overview</h1>
        <p className="mt-1 text-[13.5px] text-muted-foreground">Welcome back! Here's your publishing overview.</p>
        <div className="mt-4 flex gap-1 border-b border-border">
          {TABS.map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={cn(
                "relative px-3 py-2 text-[13px] font-semibold transition-colors",
                tab === t ? "text-foreground" : "text-muted-foreground hover:text-foreground"
              )}
            >
              {t}
              {tab === t && <span className="absolute inset-x-0 -bottom-px h-0.5 rounded-full bg-primary" />}
            </button>
          ))}
        </div>
      </div>
      <button className="inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2.5 text-[13px] font-bold text-primary-foreground shadow-sm transition-opacity hover:opacity-90">
        <Plus className="h-4 w-4" /> Create post
      </button>
    </div>
  );
}