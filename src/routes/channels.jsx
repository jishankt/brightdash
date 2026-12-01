import { createFileRoute } from "@tanstack/react-router";
import AppShell from "@/components/dashboard/AppShell";
import WorkspaceHeader from "@/components/channels/WorkspaceHeader";
import ChannelCards from "@/components/channels/ChannelCards";

export const Route = createFileRoute("/channels")({
  head: () => ({
    meta: [
      { title: "Workspace & channels · octopus reach" },
      { name: "description", content: "Manage official API connections and workspace settings." },
    ],
  }),
  component: ChannelsPage,
});

function ChannelsPage() {
  return (
    <AppShell title="Workspace & Channels">
      <div className="space-y-6">
        <WorkspaceHeader />
        <ChannelCards />
      </div>
    </AppShell>
  );
}