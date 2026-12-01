import { createFileRoute } from "@tanstack/react-router";
import AppShell from "@/components/dashboard/AppShell";
import HelpHeader from "@/components/help/HelpHeader";
import HelpInstructions from "@/components/help/HelpInstructions";

export const Route = createFileRoute("/help-guides")({
  head: () => ({
    meta: [
      { title: "Help & guides · octopus reach" },
      { name: "description", content: "Step-by-step instructions for every module in Octopus Reach." },
    ],
  }),
  component: HelpGuidesPage,
});

function HelpGuidesPage() {
  return (
    <AppShell title="Help & guides">
      <div className="space-y-5">
        <HelpHeader />
        <HelpInstructions />
      </div>
    </AppShell>
  );
}