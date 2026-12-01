import {
  CalendarClock,
  ChevronDown,
  Globe,
  History,
  Inbox,
  Layers,
  LayoutDashboard,
  PenLine,
  Radar,
  Sparkles,
  TrendingUp,
  Workflow,
  X,
} from "lucide-react";
import { Link, useLocation } from "@tanstack/react-router";
import { cn } from "@/lib/utils";
import { workspace } from "@/lib/dashboardData";

const NAV = [
  {
    group: "Publish",
    items: [
      { label: "Overview", icon: LayoutDashboard, to: "/" },
      { label: "Studio composer", icon: PenLine, to: "/composer" },
      { label: "Post management", icon: Layers, badge: "394", to: "/posts" },
      { label: "Scheduler & queue", icon: CalendarClock, to: "/scheduler" },
      { label: "AI autopilot", icon: Sparkles, to: "/autopilot" },
      { label: "Flow automations", icon: Workflow, to: "/flows" },
    ],
  },
  {
    group: "Platforms",
    items: [{ label: "Platform dashboards", icon: Globe, badge: "6" }],
  },
  {
    group: "Analytics",
    items: [
      { label: "Analytics & insights", icon: TrendingUp },
      { label: "Engagement inbox", icon: Inbox, badge: "1" },
      { label: "Published history", icon: History },
    ],
  },
];

export default function AppSidebar({ open, onClose }) {
  const location = useLocation();
  return (
    <>
      <div
        onClick={onClose}
        aria-hidden="true"
        className={cn(
          "fixed inset-0 z-40 bg-brand-ink/35 backdrop-blur-sm transition-opacity duration-300 lg:hidden",
          open ? "opacity-100" : "pointer-events-none opacity-0"
        )}
      />

      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-50 flex w-[272px] flex-col border-r border-border bg-white/95 backdrop-blur-xl transition-transform duration-300 ease-out lg:translate-x-0",
          open ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <div className="flex items-center gap-2.5 px-5 pb-4 pt-5">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-brand-tangerine text-white shadow-[0_8px_18px_-10px_rgba(37,99,235,0.9)]">
            <Radar className="h-[18px] w-[18px]" strokeWidth={2.4} />
          </span>
          <span className="font-display text-[17px] font-extrabold tracking-tight text-brand-ink">
            octopus<span className="text-brand-tangerine"> reach</span>
          </span>
          <button
            onClick={onClose}
            className="ml-auto grid h-8 w-8 place-items-center rounded-lg text-muted-foreground hover:bg-muted lg:hidden"
            aria-label="Close menu"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="px-4">
          <div className="flex items-center gap-2.5 rounded-xl border border-border bg-brand-cream/70 px-3 py-2.5">
            <span className="grid h-7 w-7 place-items-center rounded-lg bg-white text-[11px] font-bold text-brand-ink shadow-sm">
              {workspace.initials}
            </span>
            <span className="min-w-0">
              <span className="block truncate text-[13px] font-semibold leading-tight text-brand-ink">
                {workspace.name}
              </span>
              <span className="block text-[11px] text-muted-foreground">{workspace.kind}</span>
            </span>
            <ChevronDown className="ml-auto h-4 w-4 shrink-0 text-muted-foreground" />
          </div>
        </div>

        <nav className="mt-5 flex-1 space-y-6 overflow-y-auto px-3 pb-4">
          {NAV.map((section) => (
            <div key={section.group}>
              <p className="eyebrow px-3 pb-2 text-muted-foreground/70">{section.group}</p>
              <ul className="space-y-1">
                {section.items.map((item) => {
                  const active = item.to ? location.pathname === item.to : false;
                  const inner = (
                    <>
                      <item.icon
                        className={cn(
                          "h-[17px] w-[17px] shrink-0",
                          active ? "text-brand-tangerine" : "text-muted-foreground/80"
                        )}
                        strokeWidth={2.1}
                      />
                      <span className="truncate">{item.label}</span>
                      {item.badge ? (
                        <span
                          className={cn(
                            "ml-auto rounded-full px-2 py-0.5 text-[10.5px] font-bold",
                            active ? "bg-brand-tangerine text-white" : "bg-muted text-brand-ink/70"
                          )}
                        >
                          {item.badge}
                        </span>
                      ) : null}
                    </>
                  );
                  const cls = cn(
                    "group flex items-center gap-2.5 rounded-xl px-3 py-2 text-[13.5px] transition-colors",
                    active
                      ? "bg-brand-tangerine/10 font-semibold text-brand-ink"
                      : "text-muted-foreground hover:bg-muted"
                  );
                  return (
                    <li key={item.label}>
                      {item.to ? (
                        <Link to={item.to} aria-current={active ? "page" : undefined} className={cls}>
                          {inner}
                        </Link>
                      ) : (
                        <div className={cls}>{inner}</div>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </nav>

        <div className="mx-3 mb-3 rounded-2xl bg-brand-mint/70 p-3.5">
          <p className="text-[13px] font-bold text-brand-ink">Your data. Your server.</p>
          <p className="mt-0.5 text-[11.5px] text-brand-ink/55">Self-hosted &amp; private</p>
          <div className="mt-2.5 flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-brand-lagoon" />
            <span className="text-[11px] font-semibold text-brand-lagoon">All systems operational</span>
          </div>
        </div>

        <div className="flex items-center gap-2.5 border-t border-border px-4 py-3.5">
          <span className="grid h-9 w-9 place-items-center rounded-full bg-brand-ink text-[11.5px] font-bold text-white">
            {workspace.initials}
          </span>
          <span className="min-w-0">
            <span className="block truncate text-[13px] font-semibold leading-tight text-brand-ink">
              {workspace.name}
            </span>
            <span className="block text-[11px] text-muted-foreground">{workspace.role}</span>
          </span>
        </div>
      </aside>
    </>
  );
}