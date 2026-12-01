import { createFileRoute } from "@tanstack/react-router";
import AppShell from "@/components/dashboard/AppShell";
import SettingsHero from "@/components/settings/SettingsHero";
import DatabaseSection from "@/components/settings/DatabaseSection";
import SecuritySection from "@/components/settings/SecuritySection";
import AiIntegrations from "@/components/settings/AiIntegrations";
import DangerZone from "@/components/settings/DangerZone";

export const Route = createFileRoute("/workspace-settings")({
  head: () => ({
    meta: [
      { title: "Workspace settings · octopus reach" },
      { name: "description", content: "Preferences, privacy and self-hosting controls." },
    ],
  }),
  component: WorkspaceSettingsPage,
});

function WorkspaceSettingsPage() {
  return (
    <AppShell title="Workspace settings">
      <div className="space-y-5">
        <SettingsHero />
        <DatabaseSection />
        <SecuritySection />
        <AiIntegrations />
        <DangerZone />
      </div>
    </AppShell>
  );
}