import { RefreshCw, Plus } from "lucide-react";
import { workspace } from "@/lib/dashboardData";

export default function HeroBanner() {
  return (
    <div className="flex flex-wrap items-end justify-between gap-4">
      <div>
        <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-muted-foreground">Your creative control room</p>
        <h1 className="mt-2 font-display text-[30px] font-extrabold tracking-tight text-foreground sm:text-[34px]">A good day to show up.</h1>
        <p className="mt-1.5 text-[13.5px] text-muted-foreground">{workspace.date} · Your workspace at a glance</p>
      </div>
      <div className="flex flex-wrap gap-3">
        <button className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2.5 text-[13px] font-semibold text-foreground shadow-sm transition-colors hover:bg-muted">
          <RefreshCw className="h-4 w-4" /> Sync Live Data
        </button>
        <button className="inline-flex items-center gap-2 rounded-full bg-foreground px-4 py-2.5 text-[13px] font-bold text-background shadow-sm transition-opacity hover:opacity-90">
          <Plus className="h-4 w-4" /> Create post
        </button>
      </div>
    </div>
  );
}