import { useState } from "react";
import { cn } from "@/lib/utils";
import { Plus } from "lucide-react";
import { platformFilters } from "@/lib/dashboardData";
import { composeColor } from "@/lib/platformData";

const GREEN = "#10b981";
const INTERVALS = ["Hourly", "Daily", "Weekly", "Monthly", "Yearly", "All Time"];

export default function MultiChannelInsight({ active, onChange }) {
  const [interval, setInterval] = useState("Weekly");

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="flex items-center gap-3">
          <span
            className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] font-bold"
            style={{ background: "rgba(16,185,129,0.12)", color: GREEN }}
          >
            <span className="h-1.5 w-1.5 rounded-full" style={{ background: GREEN }} /> 6/6 Active
          </span>
          <div>
            <h2 className="font-heading text-[19px] font-extrabold tracking-tight text-slate-900">Multi-Channel Social Insights</h2>
            <p className="text-[12.5px] text-slate-500">
              Unified cross-platform intelligence across LinkedIn, Instagram, Facebook, Pinterest, YouTube & Google Business.
            </p>
          </div>
        </div>
        <button
          className="inline-flex items-center gap-1.5 rounded-full px-4 py-2.5 text-[13px] font-bold text-white shadow-sm transition-transform hover:-translate-y-0.5"
          style={{ background: GREEN, boxShadow: `0 14px 28px -14px ${GREEN}` }}
        >
          <Plus className="h-4 w-4" /> Compose Post
        </button>
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap gap-1.5">
          {platformFilters.map((f) => {
            const isActive = active === f.key;
            return (
              <button
                key={f.key}
                onClick={() => onChange(f.key)}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[12px] font-semibold transition-colors",
                  isActive ? "border-transparent text-white" : "border-slate-200 bg-white text-slate-600 hover:text-slate-900"
                )}
                style={isActive ? { background: composeColor[f.key] ?? GREEN } : undefined}
              >
                {f.name}
                <span
                  className={cn(
                    "rounded-full px-1.5 py-0.5 text-[10px] font-bold",
                    isActive ? "bg-white/25 text-white" : "bg-slate-100 text-slate-500"
                  )}
                >
                  {f.count}
                </span>
              </button>
            );
          })}
        </div>

        <div className="flex gap-1 rounded-xl border border-slate-200 bg-slate-50 p-1">
          {INTERVALS.map((it) => (
            <button
              key={it}
              onClick={() => setInterval(it)}
              className={cn(
                "rounded-lg px-2.5 py-1.5 text-[11.5px] font-semibold transition-colors",
                interval === it ? "bg-slate-900 text-white" : "text-slate-500 hover:text-slate-900"
              )}
            >
              {it}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}