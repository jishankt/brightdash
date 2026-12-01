import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import AppShell from "@/components/dashboard/AppShell";
import PlatformTabs from "@/components/platform/PlatformTabs";
import ConnectionCard from "@/components/platform/ConnectionCard";
import PlatformMetrics from "@/components/platform/PlatformMetrics";
import PerformanceEngine from "@/components/platform/PerformanceEngine";
import PublishedGrid from "@/components/platform/PublishedGrid";
import { platformFilters } from "@/lib/dashboardData";

export const Route = createFileRoute("/platform-dashboards")({
  head: () => ({
    meta: [
      { title: "Platform dashboards · octopus reach" },
      { name: "description", content: "Per-platform live dashboards across every connected network." },
    ],
  }),
  component: PlatformDashboardsPage,
});

function PlatformDashboardsPage() {
  const [platform, setPlatform] = useState("instagram");
  const pf = platformFilters.find((p) => p.key === platform);
  const count = pf?.count ?? 0;

  return (
    <AppShell title={`${platform.charAt(0).toUpperCase()}${platform.slice(1)} Platform Dashboard`}>
      <div className="space-y-5">
        <PlatformTabs active={platform} onChange={setPlatform} />
        <ConnectionCard platform={platform} />
        <PlatformMetrics platform={platform} />
        <PerformanceEngine />
        <PublishedGrid count={count} />
      </div>
    </AppShell>
  );
}