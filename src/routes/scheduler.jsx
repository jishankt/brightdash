import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import AppShell from "@/components/dashboard/AppShell";
import SchedulerHero from "@/components/scheduler/SchedulerHero";
import QueueOverview from "@/components/scheduler/QueueOverview";
import CadenceChart from "@/components/scheduler/CadenceChart";
import PipelineQueue from "@/components/scheduler/PipelineQueue";

export const Route = createFileRoute("/scheduler")({
  head: () => ({
    meta: [
      { title: "Scheduler & queue · octopus reach" },
      { name: "description", content: "Plan, queue and review your scheduled publishing pipeline." },
    ],
  }),
  component: SchedulerPage,
});

function SchedulerPage() {
  const [query, setQuery] = useState("");
  return (
    <AppShell search={query} onSearch={setQuery}>
      <div className="space-y-4 sm:space-y-5">
        <SchedulerHero />
        <div className="grid gap-4 sm:gap-5 lg:grid-cols-2">
          <QueueOverview />
          <CadenceChart />
        </div>
        <PipelineQueue />
      </div>
    </AppShell>
  );
}