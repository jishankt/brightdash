import { Menu, Search } from "lucide-react";
import { workspace } from "@/lib/dashboardData";

export default function TopBar({ onMenu, search, onSearch }) {
  return (
    <header className="sticky top-0 z-30 border-b border-border/70 bg-background/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 w-full max-w-[1440px] items-center gap-3 px-4 sm:px-6 lg:px-8">
        <button
          onClick={onMenu}
          className="grid h-9 w-9 place-items-center rounded-xl border border-border bg-white text-brand-ink lg:hidden"
          aria-label="Open menu"
        >
          <Menu className="h-4 w-4" />
        </button>

        <div className="hidden items-center gap-2 text-[13px] sm:flex">
          <span className="text-muted-foreground">Workspace</span>
          <span className="text-border">/</span>
          <span className="font-semibold text-brand-ink">Overview</span>
        </div>

        <div className="ml-auto flex items-center gap-2 sm:gap-3">
          <span className="hidden items-center gap-1.5 rounded-full border border-brand-lagoon/25 bg-brand-mint/80 px-2.5 py-1 text-[11px] font-semibold text-brand-lagoon sm:flex">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-lagoon opacity-70" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-brand-lagoon" />
            </span>
            Live Auto-Sync
          </span>

          <div className="relative hidden md:block">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              value={search}
              onChange={(e) => onSearch(e.target.value)}
              placeholder="Search channels or posts"
              aria-label="Search channels"
              className="h-9 w-52 rounded-full border border-border bg-white pl-9 pr-3 text-[13px] text-brand-ink outline-none transition-shadow placeholder:text-muted-foreground/80 focus:border-brand-tangerine/50 focus:ring-4 focus:ring-brand-tangerine/15 xl:w-64"
            />
          </div>

          <div className="flex items-center gap-2 rounded-full border border-border bg-white py-1 pl-1 pr-2.5">
            <span className="grid h-7 w-7 place-items-center rounded-full bg-brand-ink text-[10.5px] font-bold text-white">
              {workspace.initials}
            </span>
            <span className="hidden text-[12.5px] font-semibold text-brand-ink sm:block">{workspace.name}</span>
          </div>
        </div>
      </div>
    </header>
  );
}