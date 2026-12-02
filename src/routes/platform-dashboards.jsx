import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Calendar } from "lucide-react";
import AppShell from "@/components/dashboard/AppShell";
import MultiChannelInsight from "@/components/platform/MultiChannelInsight";
import ConnectionCard from "@/components/platform/ConnectionCard";
import PlatformMetrics from "@/components/platform/PlatformMetrics";
import PerformanceEngine from "@/components/platform/PerformanceEngine";
import PublishedGrid from "@/components/platform/PublishedGrid";
import { platformFilters } from "@/lib/dashboardData";

const HERO = "https://media.base44.com/images/public/6b0e5fbf28924157bd6f576e/d489f0d5c041909fd58e5ce809538cd2_generated_838ff8f6.jpg";

export const Route = createFileRoute("/platform-dashboards")({
  head: () => ({
    meta: [
      { title: "Analytics & insights · octopus reach" },
      { name: "description", content: "Multi-channel social insights across every connected network." },
    ],
  }),
  component: PlatformDashboardsPage,
});

function PlatformDashboardsPage() {
  const [platform, setPlatform] = useState("all");
  const pf = platformFilters.find((p) => p.key === platform);
  const count = pf?.count ?? 0;

  return (
    <AppShell title="Analytics & insights">
      <div className="relative">
        <img
          src={HERO}
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute left-0 top-0 h-[300px] w-full object-cover"
          style={{ opacity: 0.85 }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-0 top-0 h-[360px] w-full"
          style={{ background: "linear-gradient(180deg,rgba(255,255,255,.1),rgba(247,251,255,.9) 65%,#f7fbff)" }}
        />
        <div className="ar-blob" style={{ width: 420, height: 420, background: "#c9f2e1", left: -40, top: 520 }} />
        <div className="ar-blob" style={{ width: 460, height: 460, background: "#d9ccf7", right: -60, top: 760, animationDelay: "-5s" }} />
        <div className="ar-blob" style={{ width: 380, height: 380, background: "#c4e4fb", left: 380, top: 1120, animationDelay: "-9s" }} />

        <div className="relative space-y-7 pt-8 pb-16">
          <div className="ar-rise ar-d1 flex flex-wrap items-end justify-between gap-5">
            <div>
              <h1
                className="font-heading text-[44px] font-extrabold leading-[1.05] tracking-tight sm:text-[58px]"
                style={{
                  backgroundImage: "linear-gradient(90deg,#1f9d82,#4a8fe0 55%,#8a6fe0)",
                  WebkitBackgroundClip: "text",
                  backgroundClip: "text",
                  color: "transparent",
                }}
              >
                See what's resonating.
              </h1>
              <p className="mt-3 text-[16px] text-[#5d6488]">Analytics & insights • Example performance across your channels.</p>
            </div>
            <button className="ar-btn ar-pill inline-flex items-center gap-2">
              <Calendar className="h-4 w-4" /> Last 30 days
            </button>
          </div>

          <MultiChannelInsight active={platform} onChange={setPlatform} />
          <ConnectionCard platform={platform} />
          <PlatformMetrics platform={platform} />
          <PerformanceEngine />
          <PublishedGrid count={count} />
        </div>
      </div>
    </AppShell>
  );
}