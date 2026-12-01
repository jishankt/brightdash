import { Link } from "@tanstack/react-router";
import { Moon, ArrowUpRight } from "lucide-react";

const LOGO = "https://base44.app/api/apps/6b0e5fbf28924157bd6f576e/files/mp/public/6b0e5fbf28924157bd6f576e/3b222fe26c25712e692b3d72fec3ba02_octopuslogomark.png";
const BRAND_BLUE = "#5AA6DD";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-30 border-b border-border/50 bg-background/60 backdrop-blur-2xl">
      <div className="mx-auto flex h-16 max-w-[1280px] items-center gap-6 px-5 sm:px-8">
        <Link to="/" className="flex items-center gap-2.5">
          <img src={LOGO} alt="Octopus Reach" className="h-9 w-9 rounded-xl object-cover shadow-[0_10px_24px_-10px_rgba(90,166,221,0.6)]" />
          <span className="font-display text-[17px] font-extrabold tracking-tight" style={{ color: BRAND_BLUE }}>
            octopus reach
          </span>
        </Link>
        <nav className="ml-2 hidden items-center gap-1 rounded-full border border-border bg-card/60 p-1 text-[13px] font-medium text-muted-foreground xl:flex">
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
            to="/login"
            className="hidden rounded-full px-4 py-2 text-[13px] font-semibold text-brand-ink transition-colors hover:bg-muted sm:inline-flex"
          >
            Sign in
          </Link>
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
    <footer className="relative mt-6 border-t border-border">
      <div className="mx-auto grid max-w-[1280px] gap-8 px-5 py-12 sm:px-8 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-2.5">
            <img src={LOGO} alt="Octopus Reach" className="h-8 w-8 rounded-lg object-cover" />
            <span className="text-[14px] font-bold" style={{ color: BRAND_BLUE }}>octopus reach</span>
          </div>
          <p className="mt-3 max-w-xs text-[13px] leading-relaxed text-muted-foreground">
            A calm, private content workspace. Write once, publish everywhere, keep your data on your own server.
          </p>
          <span className="mt-4 inline-flex items-center gap-1.5 text-[11.5px] font-semibold text-brand-green">
            <span className="h-1.5 w-1.5 rounded-full bg-brand-green" /> All systems operational
          </span>
        </div>
        {[
          { h: "Product", items: ["Overview", "Studio composer", "Content calendar", "AI autopilot"] },
          { h: "Resources", items: ["Documentation", "Design system", "Changelog", "Guides"] },
          { h: "Company", items: ["About", "Privacy", "Security", "Contact"] },
        ].map((col) => (
          <div key={col.h}>
            <p className="text-[12px] font-bold uppercase tracking-[0.14em] text-muted-foreground/70">{col.h}</p>
            <ul className="mt-3 space-y-2 text-[13.5px] text-brand-ink/80">
              {col.items.map((i) => (
                <li key={i}><a href="#how" className="transition-colors hover:text-brand-violet">{i}</a></li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-border">
        <div className="mx-auto flex max-w-[1280px] flex-col items-center justify-between gap-2 px-5 py-5 text-[12.5px] text-muted-foreground sm:flex-row sm:px-8">
          <span>© 2026 Octopus Reach · Calm by design.</span>
          <span className="font-medium">Self-hosted · Private · API-native</span>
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
            "radial-gradient(48% 38% at 10% -6%, #D1FAE5 0%, rgba(209,250,229,0) 62%), radial-gradient(42% 32% at 90% 0%, #CFFAFE 0%, rgba(207,250,254,0) 60%), radial-gradient(40% 30% at 50% 128%, #EDE9FF 0%, rgba(237,233,255,0) 60%)",
        }}
      />
      <SiteHeader />
      <main className="flex-1">{children}</main>
      <SiteFooter />
    </div>
  );
}