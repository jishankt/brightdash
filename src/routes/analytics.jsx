import { createFileRoute } from "@tanstack/react-router";
import AppShell from "@/components/dashboard/AppShell";
import AnalyticsHero from "@/components/analytics/AnalyticsHero";
import AnalyticsMetrics from "@/components/analytics/AnalyticsMetrics";
import PerformanceEngine from "@/components/platform/PerformanceEngine";
import PublishingActivity from "@/components/analytics/PublishingActivity";
import ContentStructure from "@/components/analytics/ContentStructure";
import BestPractices from "@/components/analytics/BestPractices";
import PipelinePosts from "@/components/analytics/PipelinePosts";
import { trajectoryLabelsWeek } from "@/lib/platformData";

export const Route = createFileRoute("/analytics")({
  head: () => ({
    meta: [
      { title: "Analytics & insights · octopus reach" },
      { name: "description", content: "Unified cross-platform intelligence across every connected channel." },
    ],
  }),
  component: AnalyticsPage,
});

function AnalyticsPage() {
  return (
    <AppShell title="Analytics & insights">
      <div className="space-y-5">
        <AnalyticsHero />
        <AnalyticsMetrics />
        <PerformanceEngine trajectoryLabels={trajectoryLabelsWeek} />
        <PublishingActivity />
        <div className="grid gap-4 lg:grid-cols-2">
          <ContentStructure />
          <BestPractices />
        </div>
        <PipelinePosts />
      </div>
    </AppShell>
  );
}