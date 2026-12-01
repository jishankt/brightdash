import { CalendarRange, SlidersHorizontal } from "lucide-react";

export default function OverviewActionBar() {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <div className="flex items-center gap-2">
        <button className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3.5 py-2 text-[12.5px] font-semibold text-foreground transition-colors hover:bg-muted">
          <CalendarRange className="h-4 w-4 text-muted-foreground" /> Nov 25 – Dec 1, 2026
        </button>
        <button className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3.5 py-2 text-[12.5px] font-semibold text-foreground transition-colors hover:bg-muted">
          <SlidersHorizontal className="h-4 w-4 text-muted-foreground" /> Filter
        </button>
      </div>
    </div>
  );
}