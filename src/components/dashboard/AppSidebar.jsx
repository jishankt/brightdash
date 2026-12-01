import { useState } from "react";
import {
  CalendarClock,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Globe,
  History,
  Inbox,
  Layers,
  LayoutDashboard,
  LogOut,
  PenLine,
  Sparkles,
  TrendingUp,
  Workflow,
  X,
  Plug,
  Settings,
  HelpCircle,
} from "lucide-react";
import { Link, useLocation, useNavigate } from "@tanstack/react-router";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import { workspace } from "@/lib/dashboardData";

const NAV = [
  {
    group: "Publish",
    items: [
      { label: "Overview", icon: LayoutDashboard, to: "/overview" },
      { label: "Studio composer", icon: PenLine, to: "/studio-composer" },
      { label: "Post management", icon: Layers, to: "/post-management", badge: "394" },
      { label: "Content calendar", icon: CalendarClock, to: "/scheduler" },
      { label: "AI autopilot", icon: Sparkles, to: "/ai-autopilot" },
      { label: "Flow automations", icon: Workflow, to: "/flow-automations" },
    ],
  },
  {
    group: "Platforms",
    items: [{ label: "Platform dashboards", icon: Globe, to: "/platform-dashboards", badge: "6" }],
  },
  {
    group: "Analytics",
    items: [
      { label: "Analytics & insights", icon: TrendingUp, to: "/analytics" },
      { label: "Engagement inbox", icon: Inbox, to: "/engagement-inbox", badge: "1" },
      { label: "Published history", icon: History, to: "/published-history" },
    ],
  },
  {
    group: "Workspace",
    items: [
      { label: "Channels", icon: Plug, to: "/channels", badge: "6/6" },
      { label: "Workspace settings", icon: Settings, to: "/workspace-settings" },
      { label: "Help & guides", icon: HelpCircle, to: "/help-guides" },
    ],
  },
];

export default function AppSidebar({ open, onClose }) {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const [pinned, setPinned] = useState(false);
  const expanded = pinned || open;

  return (
    <>
      <div
        onClick={onClose}
        aria-hidden="true"
        className={cn(
          "fixed inset-0 z-40 bg-brand-ink/30 backdrop-blur-sm transition-opacity duration-300 lg:hidden",
          open ? "opacity-100" : "pointer-events-none opacity-0"
        )}
      />
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-50 flex w-[272px] flex-col overflow-hidden border-r border-border bg-sidebar/95 backdrop-blur-xl transition-[width,transform] duration-300 ease-out lg:translate-x-0",
          open ? "translate-x-0" : "-translate-x-full",
          expanded ? "lg:w-[272px]" : "lg:w-[84px]"
        )}
      >
        <div className={cn("flex items-center px-3 pb-4 pt-5", expanded ? "" : "justify-center")}>
          {expanded ? (
            <div className="flex items-center gap-2">
              <span className="grid h-9 w-9 shrink-0 overflow-hidden rounded-xl">
                <img
                  src="https://base44.app/api/apps/6b0e5fbf28924157bd6f576e/files/mp/public/6b0e5fbf28924157bd6f576e/2ec81405e332509ee2f217c07fcd33e0_octopuslogomark.png"
                  alt="Octopus Reach"
                  className="h-full w-full object-cover"
                />
              </span>
              <span className="font-display text-[17px] font-extrabold tracking-tight text-brand-ink">
                Octopus <span className="text-brand-violet">Reach</span>
              </span>
            </div>
          ) : (
            <span className="grid h-9 w-9 shrink-0 overflow-hidden rounded-xl">
              <img
                src="https://base44.app/api/apps/6b0e5fbf28924157bd6f576e/files/mp/public/6b0e5fbf28924157bd6f576e/2ec81405e332509ee2f217c07fcd33e0_octopuslogomark.png"
                alt="Octopus Reach"
                className="h-full w-full object-cover"
              />
            </span>
          )}
        </div>

        <div className="px-3">
          <button
            onClick={() => toast("Company switching is next up.")}
            className={cn(
              "flex w-full items-center gap-2.5 rounded-xl border border-border bg-muted/60 px-3 py-2.5",
              expanded ? "text-left" : "justify-center"
            )}
          >
            <span className="grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-brand-violet text-[11px] font-bold text-white">
              {workspace.initials}
            </span>
            {expanded && (
              <span className="min-w-0">
                <span className="block truncate text-[12px] font-semibold leading-tight text-foreground">
                  {workspace.name}
                </span>
                <span className="block text-[10.5px] text-muted-foreground">Switch company</span>
              </span>
            )}
            {expanded && <ChevronDown className="ml-auto h-4 w-4 shrink-0 text-muted-foreground" />}
          </button>
        </div>

        <nav className={cn("mt-5 flex-1 overflow-y-auto px-3 pb-4", expanded ? "space-y-6" : "space-y-1")}>
          {NAV.map((section) => (
            <div key={section.group}>
              {expanded && <p className="eyebrow px-3 pb-2 text-muted-foreground/70">{section.group}</p>}
              <ul className="space-y-1">
                {section.items.map((item) => {
                  const active = item.to ? pathname === item.to : false;
                  return (
                    <li key={item.label}>
                      <Link
                        to={item.to}
                        className={cn(
                          "group relative flex items-center gap-2.5 rounded-xl px-3 py-2 text-[13.5px] transition-colors",
                          expanded ? "justify-start" : "justify-center",
                          active ? "bg-primary/10 font-semibold text-primary" : "text-muted-foreground hover:bg-muted/60"
                        )}
                      >
                        <item.icon
                          className={cn("h-[17px] w-[17px] shrink-0", active ? "text-brand-violet" : "text-muted-foreground/80")}
                          strokeWidth={2.1}
                        />
                        {expanded && <span className="truncate">{item.label}</span>}
                        {expanded && item.badge ? (
                          <span
                            className={cn(
                              "ml-auto rounded-full px-2 py-0.5 text-[10.5px] font-bold",
                              active ? "bg-brand-violet text-white" : "bg-muted text-foreground/70"
                            )}
                          >
                            {item.badge}
                          </span>
                        ) : null}
                        {!expanded && item.badge ? (
                          <span className="absolute right-3 h-1.5 w-1.5 rounded-full bg-brand-tangerine" />
                        ) : null}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </nav>

        <div className={cn("px-3 pb-1 pt-1", expanded ? "" : "flex justify-center")}>
          <button
            onClick={() => setPinned((p) => !p)}
            className="flex items-center gap-2 rounded-xl px-3 py-2 text-[12.5px] font-semibold text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            aria-label={expanded ? "Collapse sidebar" : "Expand sidebar"}
          >
            {expanded ? <ChevronLeft className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
            {expanded && <span>Collapse</span>}
          </button>
        </div>

        {expanded ? (
          <div className="mx-3 mb-3 rounded-2xl bg-brand-mint/70 p-3.5">
            <p className="text-[13px] font-bold text-brand-ink">Your data. Your server.</p>
            <p className="mt-0.5 text-[11.5px] text-brand-ink/55">Self-hosted & private</p>
            <div className="mt-2.5 flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-brand-green" />
              <span className="text-[11px] font-semibold text-brand-green">All systems operational</span>
            </div>
          </div>
        ) : (
          <div className="mx-auto mb-3 flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-brand-green" />
            <span className="h-2 w-2 rounded-full bg-brand-violet/40" />
          </div>
        )}

        <div className={cn("flex items-center gap-2.5 border-t border-border px-3 py-3.5", expanded ? "" : "justify-center")}>
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-brand-violet text-[11.5px] font-bold text-white">
            {workspace.initials}
          </span>
          {expanded && (
            <span className="min-w-0">
              <span className="block truncate text-[12.5px] font-semibold leading-tight text-foreground">
                {workspace.name}
              </span>
              <span className="block text-[10.5px] text-muted-foreground">@admin · Super Admin</span>
            </span>
          )}
          {expanded && (
            <button
              onClick={() => navigate({ to: "/login" })}
              className="ml-auto grid h-7 w-7 place-items-center rounded-lg text-muted-foreground hover:bg-muted"
              aria-label="Sign out"
            >
              <LogOut className="h-4 w-4" />
            </button>
          )}
        </div>
      </aside>
    </>
  );
}