import { ArrowRight } from "lucide-react";
import { Link } from "@tanstack/react-router";

const LOGO = "https://base44.app/api/apps/6b0e5fbf28924157bd6f576e/files/mp/public/6b0e5fbf28924157bd6f576e/3b222fe26c25712e692b3d72fec3ba02_octopuslogomark.png";
const NAVY = "#1A1A1A";
const SLATE = "#4A4A4A";
const GREEN = "#00C853";

export function SiteHeader() {
  const items = [
    { label: "Product", to: "/", active: true },
    { label: "How it works", href: "#solutions" },
    { label: "Architecture", href: "#features" },
    { label: "Documentation", to: "/documentation" },
    { label: "Design system", to: "/design-system" },
  ];
  return (
    <header className="sticky top-0 z-30 border-b border-black/[0.06] bg-white/90 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-[1180px] items-center gap-4 px-5 sm:px-8">
        <Link to="/" className="flex items-center gap-2">
          <img src={LOGO} alt="Octopus Reach" className="h-8 w-8 rounded-lg object-cover" />
          <span className="font-display text-[17px] font-extrabold tracking-tight" style={{ color: NAVY }}>
            octopus reach
          </span>
        </Link>
        <nav className="mx-auto hidden items-center gap-1 rounded-full border border-black/[0.06] bg-[#F8F9FA] p-1 lg:flex">
          {items.map((it) =>
            it.to ? (
              <Link
                key={it.label}
                to={it.to}
                className="rounded-full px-3.5 py-1.5 text-[13px] font-semibold transition-colors"
                style={it.active ? { background: GREEN, color: "#fff" } : { color: SLATE }}
              >
                {it.label}
              </Link>
            ) : (
              <a
                key={it.label}
                href={it.href}
                className="rounded-full px-3.5 py-1.5 text-[13px] font-semibold transition-colors hover:bg-white"
                style={{ color: SLATE }}
              >
                {it.label}
              </a>
            )
          )}
        </nav>
        <div className="ml-auto flex items-center gap-3">
          <Link
            to="/login"
            className="text-[14px] font-semibold transition-opacity hover:opacity-70"
            style={{ color: NAVY }}
          >
            Sign in
          </Link>
          <Link
            to="/overview"
            className="inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 text-[13px] font-bold text-white transition-transform hover:-translate-y-0.5"
            style={{ background: GREEN }}
          >
            Launch Studio <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </header>
  );
}

export function SiteFooter() {
  const cols = [
    { h: "Product", items: ["Overview", "Studio composer", "Content calendar", "AI autopilot"] },
    { h: "Resources", items: ["Documentation", "Design system", "Changelog", "Guides"] },
    { h: "Company", items: ["About", "Privacy", "Security", "Contact"] },
  ];
  return (
    <footer className="border-t border-black/[0.06] bg-white">
      <div className="mx-auto grid max-w-[1180px] gap-8 px-5 py-14 sm:px-8 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-2">
            <img src={LOGO} alt="Octopus Reach" className="h-8 w-8 rounded-lg object-cover" />
            <span className="text-[14px] font-bold" style={{ color: NAVY }}>
              octopus reach
            </span>
          </div>
          <p className="mt-3 max-w-xs text-[13px] leading-relaxed" style={{ color: SLATE }}>
            A calm, private content workspace. Write once, publish everywhere, keep your data on your own server.
          </p>
        </div>
        {cols.map((col) => (
          <div key={col.h}>
            <p className="text-[12px] font-bold uppercase tracking-[0.14em]" style={{ color: SLATE }}>
              {col.h}
            </p>
            <ul className="mt-3 space-y-2 text-[13.5px]" style={{ color: NAVY }}>
              {col.items.map((i) => (
                <li key={i}>
                  <a href="#features" className="opacity-80 transition-opacity hover:opacity-100">
                    {i}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-black/[0.06]">
        <div
          className="mx-auto flex max-w-[1180px] flex-col items-center justify-between gap-2 px-5 py-5 text-[12.5px] sm:flex-row sm:px-8"
          style={{ color: SLATE }}
        >
          <span>© 2026 Octopus Reach · Calm by design.</span>
          <span className="font-medium">Self-hosted · Private · API-native</span>
        </div>
      </div>
    </footer>
  );
}

export default function SiteChrome({ children }) {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <SiteHeader />
      <main className="flex-1">{children}</main>
      <SiteFooter />
    </div>
  );
}