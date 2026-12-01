import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Search, ExternalLink, BookOpen, ChevronRight } from "lucide-react";
import SiteChrome from "@/components/site/SiteChrome";
import { cn } from "@/lib/utils";

const GREEN = "#00c853";

const TABS = [
  "All Modules",
  "Studio Composer",
  "Post Management",
  "Engagement Inbox",
  "AI Autopilot",
  "Queue & Scheduling",
  "Analytics & Trends",
  "Platform Dashboards",
  "Workspace & Channels",
];

const CAPS = [
  "Multi-network publishing to LinkedIn, Facebook, Instagram, YouTube, and Google Business",
  "Authentic native preview cards for LinkedIn, Facebook, and Instagram",
  "Support for single images, multi-image carousels, and video formats",
  "Instant publishing or flexible calendar scheduling",
];

const STEPS = [
  { t: "Select Destination Channels", a: "Click the platform icons at the top of the composer to choose where your post will be published." },
  { t: "Write your message", a: "Type your update in the main text area. Hashtags and mentions are preserved per network." },
  { t: "Attach media", a: "Add a single image, a multi-image carousel, or a video from your library." },
  { t: "Preview each channel", a: "Switch the preview tabs to see exactly how the post renders natively on each network." },
  { t: "Publish or schedule", a: "Publish immediately, or pick a calendar slot to queue the post for the best time." },
];

function DocPage() {
  const [tab, setTab] = useState("All Modules");
  return (
    <SiteChrome>
      <section className="mx-auto max-w-[1280px] px-5 py-16 sm:px-8 lg:py-24">
        <span className="text-[12px] font-bold uppercase tracking-[0.16em]" style={{ color: GREEN }}>User manual & module guides</span>
        <h1 className="mt-4 font-display text-[44px] font-extrabold tracking-tight text-[#1a1a1a] sm:text-[56px]">How each module works.</h1>
        <p className="mt-4 max-w-2xl text-[16px] leading-relaxed text-muted-foreground">
          Comprehensive, step-by-step instructions on how to use every feature in Octopus Reach: composing posts, inspecting analytics, managing comments, and generating AI content.
        </p>

        <div className="mt-10 flex items-center gap-4 rounded-2xl border border-border bg-white p-6 shadow-[0_20px_50px_-44px_rgba(20,30,50,0.4)]">
          <span
            className="grid h-12 w-12 place-items-center rounded-2xl"
            style={{ background: "rgba(0,200,83,0.12)", color: GREEN }}
          >
            <BookOpen className="h-5 w-5" />
          </span>
          <div className="min-w-0">
            <p className="text-[11px] font-bold uppercase tracking-wide text-muted-foreground">DailyPost User Manual & Module Guides</p>
            <p className="text-[16px] font-bold text-[#1a1a1a]">How to Use Each Module</p>
          </div>
          <a href="#" className="ml-auto inline-flex items-center gap-1.5 text-[13px] font-semibold hover:underline" style={{ color: GREEN }}>
            Open Full Manual <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>

        <div className="relative mt-6">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input
            placeholder="Search guides: How to publish, preview layouts, reply to comments, use AI autopilot, schedule posts..."
            className="h-14 w-full rounded-2xl border border-border bg-white pl-12 pr-4 text-[14px] text-[#1a1a1a] outline-none focus:border-[#00c853]/50 focus:ring-4 focus:ring-[#00c853]/10"
          />
        </div>

        <div className="mt-6 flex flex-wrap gap-2">
          {TABS.map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={cn(
                "rounded-full border px-3.5 py-1.5 text-[12.5px] font-semibold transition-colors",
                tab === t ? "text-white" : "border-border bg-white text-muted-foreground hover:text-[#1a1a1a]"
              )}
              style={tab === t ? { background: GREEN, borderColor: GREEN } : undefined}
            >
              {t}
            </button>
          ))}
        </div>

        <article className="mt-12">
          <span className="text-[11px] font-bold uppercase tracking-[0.16em]" style={{ color: GREEN }}>Studio Composer</span>
          <div className="mt-2 flex items-center gap-2">
            <span
              className="rounded-full px-2.5 py-1 text-[11px] font-semibold"
              style={{ background: "rgba(0,200,83,0.12)", color: GREEN }}
            >
              Core Workflow
            </span>
          </div>
          <h2 className="mt-4 font-display text-[32px] font-extrabold tracking-tight text-[#1a1a1a]">How to Create, Preview & Publish Posts</h2>
          <p className="mt-3 max-w-3xl text-[15px] leading-relaxed text-muted-foreground">
            The Studio Composer is your content creation studio. Draft social updates, attach photos or videos, preview how they look natively on each social network, and publish or schedule them simultaneously.
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {CAPS.map((c) => (
              <span key={c} className="rounded-full border border-border bg-muted/40 px-3 py-1.5 text-[12px] font-medium text-[#1a1a1a]/70">{c}</span>
            ))}
          </div>

          <p className="mt-10 text-[13px] font-bold uppercase tracking-wide text-[#1a1a1a]">Step-by-step instructions:</p>
          <ol className="mt-5 space-y-5">
            {STEPS.map((s, i) => (
              <li key={s.t} className="flex gap-4">
                <span
                  className="grid h-8 w-8 shrink-0 place-items-center rounded-full text-[13px] font-bold text-white"
                  style={{ background: GREEN }}
                >
                  {i + 1}
                </span>
                <div>
                  <p className="text-[15px] font-bold text-[#1a1a1a]">{i + 1}. {s.t}</p>
                  <p className="mt-0.5 text-[14px] leading-relaxed text-muted-foreground"><span className="font-semibold text-[#1a1a1a]/80">Action:</span> {s.a}</p>
                </div>
              </li>
            ))}
          </ol>

          <div className="mt-12 flex items-center justify-between rounded-2xl border border-border bg-muted/40 px-5 py-4">
            <p className="text-[13.5px] font-medium text-[#1a1a1a]/75">Up next: Post Management — review, filter and re-publish live posts.</p>
            <Link to="/design-system" className="inline-flex items-center gap-1.5 text-[13px] font-semibold hover:underline" style={{ color: GREEN }}>
              Next guide <ChevronRight className="h-4 w-4" />
            </Link>
          </div>
        </article>
      </section>
    </SiteChrome>
  );
}

export const Route = createFileRoute("/documentation")({
  head: () => ({
    meta: [
      { title: "Documentation · octopus reach" },
      { name: "description", content: "Step-by-step instructions for every module in Octopus Reach." },
    ],
  }),
  component: DocPage,
});