import { useState } from "react";
import { Plus } from "lucide-react";
import { platformFilters } from "@/lib/dashboardData";

const INTERVALS = ["Hourly", "Daily", "Weekly", "Monthly", "Yearly", "All Time"];

export default function MultiChannelInsight({ active, onChange }) {
  const [interval, setInterval] = useState("Weekly");
  return (
    <div className="ar-card ar-rise ar-d2">
      <div className="flex flex-wrap items-start justify-between gap-6">
        <div>
          <span className="ar-act">
            <span className="ar-dot" />6/6 Active
          </span>
          <h2 className="mt-3.5 font-heading text-[30px] font-extrabold tracking-tight text-[#25284a]">Multi-Channel Social Insights</h2>
          <p className="mt-2 max-w-xl text-[14px] leading-relaxed text-[#5d6488]">
            Unified cross-platform intelligence across LinkedIn, Instagram, Facebook, Pinterest, YouTube & Google Business.
          </p>
        </div>
        <button className="ar-btn ar-comp">
          <Plus className="h-4 w-4" /> Compose Post
        </button>
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-5">
        <div className="flex flex-wrap gap-2.5">
          {platformFilters.map((f) => {
            const on = active === f.key;
            return (
              <button
                key={f.key}
                onClick={() => onChange(f.key)}
                className={`ar-btn ar-chip ${on ? "ar-chip-on" : ""}`}
              >
                {f.name}
                <i>{f.count}</i>
              </button>
            );
          })}
        </div>
        <div className="ar-tog">
          {INTERVALS.map((it) => (
            <button
              key={it}
              onClick={() => setInterval(it)}
              className={`ar-btn ar-tg ${interval === it ? "ar-tg-on" : ""}`}
            >
              {it}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}