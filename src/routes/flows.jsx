import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import AppShell from "@/components/dashboard/AppShell";
import FlowsHero from "@/components/flows/FlowsHero";
import FlowToolbar from "@/components/flows/FlowToolbar";
import FlowCanvas from "@/components/flows/FlowCanvas";

export const Route = createFileRoute("/flows")({
  head: () => ({
    meta: [
      { title: "Flow automations · octopus reach" },
      {
        name: "description",
        content: "Build visual automations that run your publishing routine automatically.",
      },
    ],
  }),
  component: FlowsPage,
});

function FlowsPage() {
  const [query, setQuery] = useState("");
  return (
    <AppShell search={query} onSearch={setQuery}>
      <div className="space-y-4 sm:space-y-5">
        <FlowsHero />
        <FlowToolbar />
        <FlowCanvas />
      </div>
    </AppShell>
  );
}