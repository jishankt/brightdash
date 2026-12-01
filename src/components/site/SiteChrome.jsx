import { Link } from "@tanstack/react-router";
import { Radar, Moon, ArrowUpRight } from "lucide-react";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-30 border-b border-border/60 bg-background/70 backdrop-blur-2xl">
      <div className="mx-auto flex h-16 max-w-[1180px] items-center gap-8 px-6">
        <Link to="/" className="flex items-center gap-2.5">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-brand-violet to-brand-lagoon text-white shadow-[0_10px_24px_-10px_rgba(16,185,129,0.7)]">
            <Radar className="h-[18px] w-[18px]" strokeWidth={2.4} />
          </span>
          <span className="font-display text-[17px] font-extrabold tracking-tight text-brand-ink">
            octopus<span className="text-brand-violet"> reach</span>
          </span>
        </Link>
        <nav className="ml-2 hidden items-center gap-1 rounded-full border border-border bg-card/60 p-1 text-[13px] font-medium text-muted-foreground lg:flex">
          <Link to="/" className="rounded-full px-3.5 py-1.5 transition-colors hover:bg-muted hover:text-brand-ink">Product</Link>
          <a href="#how" className="rounded-full px-3.5 py-1.5 transition-colors hover:bg-muted hover:text-brand-ink">How it works</a>
          <Link to="/documentation" className="rounded-full px-3.5 py-1.5 transition-colors hover:bg-muted hover:text-brand-ink">Documentation</Link>
          <Link to="/design-system" className="rounded-full px-3.5 py-1.5 transition-colors hover:bg-muted hover:text-brand-ink">Design system</Link>
        </nav>
        <div className="ml-auto flex items-center gap-2.5">
          <button className="grid h-9 w-9 place-items-center rounded-xl border border-border bg-card text-muted-foreground transition-colors hover:text-brand-ink" aria-label="Toggle theme">
            <Moon className="h-4 w-4" />
          </button>
          <Link
            to="/overview"
            className="inline-flex items-center gap-1.5 rounded-full bg-brand-violet px-4 py-2 text-[13px] font-semibold text-white shadow-[0_12px_24px_-12px_rgba(16,185,129,0.9)] transition-transform hover:-translate-y-0.5"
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
    <footer className="relative mt-10 border-t border-border">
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
    <div className="relative flex min-h-screen flex-col bg-background">
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-10"
        style={{
          backgroundImage:
            "radial-gradient(46% 36% at 12% -4%, #D1FAE5 0%, rgba(209,250,229,0) 62%), radial-gradient(40% 30% at 88% 2%, #CFFAFE 0%, rgba(207,250,254,0) 60%), radial-gradient(38% 28% at 50% 120%, #EDE9FF 0%, rgba(237,233,255,0) 60%)",
        }}
      />
      <SiteHeader />
      <main className="flex-1">{children}</main>
      <SiteFooter />
    </div>
  );
}