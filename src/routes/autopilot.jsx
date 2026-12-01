import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import AppShell from "@/components/dashboard/AppShell";
import AutopilotHero from "@/components/autopilot/AutopilotHero";
import AutopilotConfig from "@/components/autopilot/AutopilotConfig";
import AuthoringTone from "@/components/autopilot/AuthoringTone";
import CampaignBuilder from "@/components/autopilot/CampaignBuilder";
import AutopilotQueue from "@/components/autopilot/AutopilotQueue";

export const Route = createFileRoute("/autopilot")({
  head: () => ({
    meta: [
      { title: "AI autopilot · octopus reach" },
      {
        name: "description",
        content: "Configure autopilot to generate and queue posts in your voice on a schedule.",
      },
    ],
  }),
  component: AutopilotPage,
});

function AutopilotPage() {
  const [query, setQuery] = useState("");
  return (
    <AppShell search={query} onSearch={setQuery}>
      <div className="space-y-4 sm:space-y-5">
        <AutopilotHero />
        <div className="grid gap-4 sm:gap-5 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <AutopilotConfig />
          </div>
          <AuthoringTone />
        </div>
        <CampaignBuilder />
        <AutopilotQueue />
      </div>
    </AppShell>
  );
}