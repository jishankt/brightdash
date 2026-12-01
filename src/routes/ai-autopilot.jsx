import { createFileRoute } from "@tanstack/react-router";
import AppShell from "@/components/dashboard/AppShell";
import AiAutopilot from "@/components/autopilot/AiAutopilot";

export const Route = createFileRoute("/ai-autopilot")({
  head: () => ({
    meta: [
      { title: "AI autopilot · octopus reach" },
      { name: "description", content: "Generate posts in your voice and queue a whole week or month on autopilot." },
    ],
  }),
  component: AiAutopilotPage,
});

function AiAutopilotPage() {
  return (
    <AppShell title="AI autopilot">
      <AiAutopilot />
    </AppShell>
  );
}