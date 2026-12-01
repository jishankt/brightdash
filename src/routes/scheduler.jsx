import { createFileRoute } from "@tanstack/react-router";
import AppShell from "@/components/dashboard/AppShell";
import Scheduler from "@/components/scheduler/Scheduler";

export const Route = createFileRoute("/scheduler")({
  head: () => ({
    meta: [
      { title: "Content calendar · octopus reach" },
      { name: "description", content: "Plan your publishing cadence and queue posts into automated daily slots." },
    ],
  }),
  component: SchedulerPage,
});

function SchedulerPage() {
  return (
    <AppShell title="Content calendar">
      <Scheduler />
    </AppShell>
  );
}