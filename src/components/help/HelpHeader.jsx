import { useState } from "react";
import { Search, ExternalLink, BookOpen } from "lucide-react";
import { cn } from "@/lib/utils";

const TABS = ["All Modules", "Studio Composer", "Post Management", "Engagement Inbox", "AI Autopilot", "Queue & Scheduling", "Analytics & Trends", "Platform Dashboards", "Workspace & Channels"];

export default function HelpHeader() {
  const [tab, setTab] = useState("All Modules");
  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-display text-[26px] font-extrabold tracking-tight text-brand-ink">User Manual & Module Guides</h1>
          <p className="text-[13px] text-muted-foreground">Step-by-step instructions on how to use every feature: Composer, Previews, Post Management, Comments, and Analytics.</p>
        </div>
        <button className="inline-flex items-center gap-1.5 rounded-full bg-brand-violet px-4 py-2 text-[13px] font-bold text-white">Open full manual</button>
      </div>

      <div className="surface mt-5 flex flex-wrap items-center gap-4 p-5">
        <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand-violetSoft text-brand-violet"><BookOpen className="h-4 w-4" /></span>
        <div className="min-w-0">
          <p className="text-[11px] font-bold uppercase tracking-wide text-muted-foreground">DailyPost User Manual & Module Guides</p>
          <p className="text-[15px] font-bold text-brand-ink">How to Use Each Module</p>
        </div>
        <a href="#" className="ml-auto inline-flex items-center gap-1.5 text-[13px] font-semibold text-brand-violet hover:underline">Open Full Manual <ExternalLink className="h-3.5 w-3.5" /></a>
      </div>

      <div className="relative mt-5">
        <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <input placeholder="Search guides: How to publish, preview layouts, reply to comments, use AI autopilot, schedule posts..." className="h-14 w-full rounded-2xl border border-border bg-white pl-12 pr-4 text-[14px] outline-none focus:border-brand-violet/50 focus:ring-4 focus:ring-brand-violet/10" />
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {TABS.map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={cn("rounded-full border px-3.5 py-1.5 text-[12.5px] font-semibold transition-colors", tab === t ? "border-brand-violet bg-brand-violet text-white" : "border-border bg-white text-muted-foreground hover:text-brand-ink")}
          >
            {t}
          </button>
        ))}
      </div>
    </div>
  );
}