import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { RefreshCw, Sparkles, MessageSquare, Search } from "lucide-react";
import AppShell from "@/components/dashboard/AppShell";
import InboxMetrics from "@/components/inbox/InboxMetrics";
import InboxThread from "@/components/inbox/InboxThread";
import { inboxPlatforms, inboxThreads } from "@/lib/inboxData";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/engagement-inbox")({
  head: () => ({
    meta: [
      { title: "Engagement inbox · octopus reach" },
      { name: "description", content: "Conversations and comments organized by platform and grouped by post." },
    ],
  }),
  component: EngagementInboxPage,
});

const STATUS = ["All", "Needs Reply", "Replied"];

function EngagementInboxPage() {
  const [platform, setPlatform] = useState("instagram");
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("All");

  const filtered = inboxThreads.filter((t) => {
    if (platform !== "all" && t.platform !== platform) return false;
    if (query && !t.snippet.toLowerCase().includes(query.toLowerCase())) return false;
    return true;
  });

  return (
    <AppShell title="Engagement inbox">
      <div className="space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <h1 className="font-display text-[24px] font-extrabold tracking-tight text-brand-ink">Social Engagement & Comments Inbox</h1>
              <span className="rounded-full bg-brand-violetSoft px-2.5 py-1 text-[11px] font-semibold text-brand-violet">Post-Grouped Architecture</span>
            </div>
            <p className="mt-1 max-w-2xl text-[13px] text-muted-foreground">
              Conversations, feedback, and customer questions organized separately by platform and grouped by post.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button className="inline-flex items-center gap-1.5 rounded-full border border-border bg-white px-3.5 py-2 text-[12.5px] font-semibold text-brand-ink">
              <RefreshCw className="h-3.5 w-3.5" /> Syncing...
            </button>
            <button className="inline-flex items-center gap-1.5 rounded-full bg-brand-violet px-4 py-2 text-[12.5px] font-bold text-white">
              <Sparkles className="h-3.5 w-3.5" /> AI Auto-Reply Studio
            </button>
          </div>
        </div>

        <InboxMetrics />

        <div className="flex flex-wrap gap-2">
          {inboxPlatforms.map((p) => (
            <button
              key={p.key}
              onClick={() => setPlatform(p.key)}
              className={cn(
                "rounded-full px-3.5 py-1.5 text-[12.5px] font-semibold transition-colors",
                platform === p.key ? "bg-brand-violet text-white" : "border border-border bg-white text-muted-foreground hover:text-brand-ink"
              )}
            >
              {p.name}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="relative min-w-[260px] flex-1">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search comments, usernames, or post keywords..."
              className="h-10 w-full rounded-full border border-border bg-white pl-10 pr-3 text-[13px] outline-none focus:border-brand-violet/50"
            />
          </div>
          <div className="flex gap-1 rounded-full border border-border bg-white p-1">
            {STATUS.map((s) => (
              <button
                key={s}
                onClick={() => setStatus(s)}
                className={cn(
                  "rounded-full px-3 py-1.5 text-[12px] font-semibold transition-colors",
                  status === s ? "bg-brand-violet text-white" : "text-muted-foreground hover:text-brand-ink"
                )}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        {filtered.length ? (
          <div className="space-y-4">
            {filtered.map((t) => (
              <InboxThread key={t.id} thread={t} />
            ))}
          </div>
        ) : (
          <div className="surface flex flex-col items-center justify-center gap-3 py-16 text-center">
            <span className="grid h-14 w-14 place-items-center rounded-full border border-border text-muted-foreground">
              <MessageSquare className="h-6 w-6" />
            </span>
            <p className="text-[14px] font-semibold text-brand-ink">No comments match this filter</p>
            <p className="text-[12.5px] text-muted-foreground">Try selecting another platform or resetting the search filter.</p>
          </div>
        )}
      </div>
    </AppShell>
  );
}