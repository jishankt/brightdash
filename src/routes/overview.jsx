import { createFileRoute } from "@tanstack/react-router";
import AppShell from "@/components/dashboard/AppShell";
import HeroBanner from "@/components/overview/HeroBanner";
import MetricGrid from "@/components/overview/MetricGrid";
import PlatformCards from "@/components/overview/PlatformCards";
import AudienceActivity from "@/components/overview/AudienceActivity";
import DistributionPanel from "@/components/overview/DistributionPanel";

export const Route = createFileRoute("/overview")({
  head: () => ({
    meta: [
      { title: "Overview · octopus reach" },
      { name: "description", content: "Your workspace at a glance: channels, reach and what's next in your queue." },
    ],
  }),
  component: OverviewPage,
});

function OverviewPage() {
  return (
    <AppShell title="Overview">
      <div className="space-y-5">
        <HeroBanner />
        <MetricGrid />
        <PlatformCards />
        <div className="grid gap-5 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <AudienceActivity />
          </div>
          <DistributionPanel />
        </div>
      </div>
    </AppShell>
  );
}