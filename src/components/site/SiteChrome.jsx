import { Link } from "@tanstack/react-router";
import { Radar, Moon, ArrowUpRight } from "lucide-react";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-30 border-b border-border bg-background/85 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-[1180px] items-center gap-8 px-6">
        <Link to="/" className="flex items-center gap-2">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-brand-violet text-white">
            <Radar className="h-4 w-4" strokeWidth={2.4} />
          </span>
          <span className="font-display text-[16px] font-extrabold tracking-tight text-brand-ink">
            octopus<span className="text-brand-violet"> reach</span>
          </span>
        </Link>
        <nav className="ml-4 hidden items-center gap-7 text-[13.5px] font-medium text-muted-foreground lg:flex">
          <Link to="/" className="hover:text-brand-ink">Product</Link>
          <a href="#how" className="hover:text-brand-ink">How it works</a>
          <Link to="/documentation" className="hover:text-brand-ink">Documentation</Link>
          <Link to="/design-system" className="hover:text-brand-ink">Design system</Link>
        </nav>
        <div className="ml-auto flex items-center gap-3">
          <button className="grid h-9 w-9 place-items-center rounded-lg border border-border bg-white text-muted-foreground hover:text-brand-ink" aria-label="Toggle theme">
            <Moon className="h-4 w-4" />
          </button>
          <Link
            to="/overview"
            className="inline-flex items-center gap-1.5 rounded-full bg-brand-violet px-4 py-2 text-[13px] font-semibold text-white hover:bg-brand-violet/90"
          >
            Launch Studio <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-[1180px] flex-col items-center gap-4 px-6 py-8 sm:flex-row">
        <div className="flex items-center gap-2">
          <span className="grid h-7 w-7 place-items-center rounded-lg bg-brand-violet text-white">
            <Radar className="h-3.5 w-3.5" strokeWidth={2.4} />
          </span>
          <span className="text-[13px] font-bold text-brand-ink">octopus reach</span>
          <span className="text-[12.5px] text-muted-foreground">© 2026 Octopus Reach · Calm by design.</span>
        </div>
        <div className="ml-auto flex items-center gap-5 text-[13px] font-medium text-muted-foreground">
          <Link to="/documentation" className="hover:text-brand-ink">Documentation</Link>
          <Link to="/design-system" className="hover:text-brand-ink">Design System</Link>
          <Link to="/login" className="font-semibold text-brand-violet hover:underline">Sign In →</Link>
        </div>
      </div>
    </footer>
  );
}

export default function SiteChrome({ children }) {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <SiteHeader />
      <main className="flex-1">{children}</main>
      <SiteFooter />
    </div>
  );
}