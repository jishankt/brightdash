import { createFileRoute } from "@tanstack/react-router";
import AppShell from "@/components/dashboard/AppShell";
import OverviewHeader from "@/components/overview/OverviewHeader";
import OverviewActionBar from "@/components/overview/OverviewActionBar";
import StatCards from "@/components/overview/StatCards";
import ConnectedChannels from "@/components/overview/ConnectedChannels";
import MonthlyStats from "@/components/overview/MonthlyStats";
import GoalsPanel from "@/components/overview/GoalsPanel";
import RecentPosts from "@/components/overview/RecentPosts";
import ChannelDonut from "@/components/overview/ChannelDonut";
import EngagementPulse from "@/components/overview/EngagementPulse";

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
        <OverviewHeader />
        <OverviewActionBar />
        <StatCards />
        <ConnectedChannels />
        <div className="grid gap-4 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <MonthlyStats />
          </div>
          <GoalsPanel />
        </div>
        <div className="grid gap-4 lg:grid-cols-3">
          <RecentPosts />
          <ChannelDonut />
          <EngagementPulse />
        </div>
      </div>
    </AppShell>
  );
}