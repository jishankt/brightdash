import { createFileRoute } from "@tanstack/react-router";
import { Download } from "lucide-react";
import AppShell from "@/components/dashboard/AppShell";
import HistoryTable from "@/components/history/HistoryTable";

export const Route = createFileRoute("/published-history")({
  head: () => ({
    meta: [
      { title: "Published history · octopus reach" },
      { name: "description", content: "A record of every post published across your channels." },
    ],
  }),
  component: PublishedHistoryPage,
});

function PublishedHistoryPage() {
  return (
    <AppShell title="Published history">
      <div className="space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h1 className="font-display text-[26px] font-extrabold tracking-tight text-brand-ink">A record of showing up.</h1>
            <p className="text-[13px] text-muted-foreground">Every post, its platforms, timestamps and dispatch logs.</p>
          </div>
          <button className="inline-flex items-center gap-1.5 rounded-full bg-brand-violet px-4 py-2 text-[13px] font-bold text-white">
            <Download className="h-4 w-4" /> Export logs
          </button>
        </div>
        <HistoryTable />
      </div>
    </AppShell>
  );
}