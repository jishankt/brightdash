import { useMemo } from "react";
import { createFileRoute } from "@tanstack/react-router";
import AppShell from "@/components/dashboard/AppShell";
import ChannelGrid from "@/components/dashboard/ChannelGrid";
import ReachCard from "@/components/dashboard/ReachCard";
import DistributionCard from "@/components/dashboard/DistributionCard";
import QueueCard from "@/components/dashboard/QueueCard";
import AiCard from "@/components/dashboard/AiCard";
import { useSearch } from "@/components/dashboard/search-context";
import { channels, distribution } from "@/lib/dashboardData";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Overview · octopus reach" },
      { name: "description", content: "Your workspace at a glance: channels, reach and what's next in your queue." },
    ],
  }),
  component: OverviewPage,
});

function OverviewPage() {
  const { query } = useSearch();
  const needle = query.trim().toLowerCase();

  const visibleChannels = useMemo(
    () =>
      channels.filter(
        (c) => !needle || c.name.toLowerCase().includes(needle) || c.handle.toLowerCase().includes(needle)
      ),
    [needle]
  );

  const visibleDistribution = useMemo(
    () => distribution.filter((d) => !needle || d.name.toLowerCase().includes(needle)),
    [needle]
  );

  return (
    <AppShell title="Overview">
      <div className="space-y-4 sm:space-y-5">
        <ChannelGrid channels={visibleChannels} query={query} />
        <div className="grid gap-4 sm:gap-5 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <ReachCard />
          </div>
          <DistributionCard items={visibleDistribution} />
        </div>
        <div className="grid gap-4 sm:gap-5 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <QueueCard />
          </div>
          <AiCard />
        </div>
      </div>
    </AppShell>
  );
}