import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Calendar } from "lucide-react";
import AppShell from "@/components/dashboard/AppShell";
import MultiChannelInsight from "@/components/platform/MultiChannelInsight";
import ConnectionCard from "@/components/platform/ConnectionCard";
import PlatformMetrics from "@/components/platform/PlatformMetrics";
import PerformanceEngine from "@/components/platform/PerformanceEngine";
import PublishedGrid from "@/components/platform/PublishedGrid";
import { platformFilters } from "@/lib/dashboardData";

export const Route = createFileRoute("/platform-dashboards")({
  head: () => ({
    meta: [
      { title: "Analytics & insights · octopus reach" },
      { name: "description", content: "Multi-channel social insights across every connected network." },
    ],
  }),
  component: PlatformDashboardsPage,
});

function PlatformDashboardsPage() {
  const [platform, setPlatform] = useState("all");
  const pf = platformFilters.find((p) => p.key === platform);
  const count = pf?.count ?? 0;

  return (
    <AppShell title="Analytics & insights">
      <div className="space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h1 className="font-heading text-[30px] font-extrabold tracking-tight text-slate-900">See what's resonating.</h1>
            <p className="text-[14px] text-slate-500">Analytics & insights • Example performance across your channels.</p>
          </div>
          <button className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3.5 py-2 text-[12.5px] font-semibold text-slate-700 shadow-sm hover:bg-slate-50">
            <Calendar className="h-3.5 w-3.5" /> Last 30 days
          </button>
        </div>
        <MultiChannelInsight active={platform} onChange={setPlatform} />
        <ConnectionCard platform={platform} />
        <PlatformMetrics platform={platform} />
        <PerformanceEngine />
        <PublishedGrid count={count} />
      </div>
    </AppShell>
  );
}