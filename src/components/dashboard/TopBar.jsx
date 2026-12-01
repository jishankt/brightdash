import { useEffect, useState } from "react";
import { Menu, Moon, Search, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { useSearch } from "./search-context";
import { workspace } from "@/lib/dashboardData";

function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const dark = mounted && theme === "dark";
  return (
    <button
      onClick={() => setTheme(dark ? "light" : "dark")}
      className="grid h-9 w-9 place-items-center rounded-xl border border-border bg-card text-foreground"
      aria-label="Toggle dark mode"
    >
      {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
    </button>
  );
}

export default function TopBar({ title, onMenu }) {
  const { query, setQuery } = useSearch();

  return (
    <header className="sticky top-0 z-30 border-b border-border/70 bg-background/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 w-full max-w-[1440px] items-center gap-3 px-4 sm:px-6 lg:px-8">
        <button
          onClick={onMenu}
          className="grid h-9 w-9 place-items-center rounded-xl border border-border bg-card text-foreground lg:hidden"
          aria-label="Open menu"
        >
          <Menu className="h-4 w-4" />
        </button>

        <div className="flex items-center gap-2">
          <span className="grid h-8 w-8 shrink-0 overflow-hidden rounded-lg">
            <img
              src="https://base44.app/api/apps/6b0e5fbf28924157bd6f576e/files/mp/public/6b0e5fbf28924157bd6f576e/2ec81405e332509ee2f217c07fcd33e0_octopuslogomark.png"
              alt="Octopus Reach"
              className="h-full w-full object-cover"
            />
          </span>
          <span className="font-display text-[15px] font-extrabold tracking-tight text-brand-ink">
            Octopus <span className="text-brand-violet">Reach</span>
          </span>
        </div>

        <div className="hidden items-center gap-2 text-[13px] sm:flex">
          <span className="text-muted-foreground">Workspace</span>
          <span className="text-border">/</span>
          <span className="font-semibold text-foreground">{title}</span>
        </div>

        <div className="ml-auto flex items-center gap-2 sm:gap-3">
          <span className="hidden items-center gap-1.5 rounded-full border border-brand-green/25 bg-brand-mint px-2.5 py-1 text-[11px] font-semibold text-brand-green sm:flex">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-green opacity-70" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-brand-green" />
            </span>
            Live Auto-Sync
          </span>

          <div className="relative hidden md:block">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search anything"
              aria-label="Search"
              className="h-9 w-52 rounded-full border border-border bg-card pl-9 pr-3 text-[13px] text-foreground outline-none transition-shadow placeholder:text-muted-foreground/80 focus:border-brand-violet/50 focus:ring-4 focus:ring-brand-violet/15 xl:w-64"
            />
          </div>

          <ThemeToggle />

          <div className="flex items-center gap-2 rounded-full border border-border bg-card py-1 pl-1 pr-2.5">
            <span className="grid h-7 w-7 place-items-center rounded-full bg-brand-violet text-[10.5px] font-bold text-white">
              {workspace.initials}
            </span>
            <span className="hidden text-[12.5px] font-semibold text-foreground sm:block">{workspace.name}</span>
          </div>
        </div>
      </div>
    </header>
  );
}