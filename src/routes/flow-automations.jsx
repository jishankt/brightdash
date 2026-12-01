import { createFileRoute } from "@tanstack/react-router";
import AppShell from "@/components/dashboard/AppShell";
import FlowAutomations from "@/components/flow/FlowAutomations";

export const Route = createFileRoute("/flow-automations")({
  head: () => ({
    meta: [
      { title: "Flow automations · octopus reach" },
      { name: "description", content: "Build once and let automated workflows keep your publishing rhythm going." },
    ],
  }),
  component: FlowAutomationsPage,
});

function FlowAutomationsPage() {
  return (
    <AppShell title="Flow automations">
      <FlowAutomations />
    </AppShell>
  );
}