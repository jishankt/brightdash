import { CheckCircle2, BarChart3, ArrowUpRight } from "lucide-react";

const NAVY = "#1A1A1A";
const SLATE = "#4A4A4A";
const GREEN = "#00C853";
const BULLETS = ["Content calendar", "Channel performance", "Audience insights", "Schedules & planning"];
const BARS = [40, 65, 52, 80, 60, 72, 90];
const STATS = [
  { k: "Reach", v: "128K" },
  { k: "Engagement", v: "9.4K" },
  { k: "Posts", v: "50+" },
];

export default function FeatureTrack() {
  return (
    <section id="features" className="bg-white py-20">
      <div className="mx-auto grid max-w-[1080px] gap-14 px-5 sm:px-8 lg:grid-cols-2 lg:items-center">
        <div>
          <p className="text-[12px] font-bold uppercase tracking-[0.16em]" style={{ color: GREEN }}>
            Track
          </p>
          <h2
            className="mt-3 font-display text-[30px] font-extrabold leading-[1.1] tracking-tight sm:text-[38px]"
            style={{ color: NAVY }}
          >
            Track every channel in one place
          </h2>
          <p className="mt-4 max-w-md text-[15px] leading-relaxed" style={{ color: SLATE }}>
            See your whole publishing pipeline at a glance — what's drafting, what's scheduled, what just went live — across every connected channel.
          </p>
          <ul className="mt-7 space-y-4">
            {BULLETS.map((b) => (
              <li key={b} className="flex items-center gap-3 text-[15.5px] font-semibold" style={{ color: NAVY }}>
                <span className="grid h-6 w-6 place-items-center rounded-full" style={{ background: "#E8F7EE" }}>
                  <CheckCircle2 className="h-4 w-4" style={{ color: "#00C853" }} />
                </span>
                {b}
              </li>
            ))}
          </ul>
        </div>

        <div
          className="rounded-2xl bg-white p-5 shadow-[0_30px_70px_-40px_rgba(10,19,48,0.4)]"
          style={{ border: "1px solid #E2E8F0" }}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="grid h-8 w-8 place-items-center rounded-lg" style={{ background: "#F1F5F9" }}>
                <BarChart3 className="h-4 w-4" style={{ color: NAVY }} />
              </span>
              <span className="text-[14px] font-bold" style={{ color: NAVY }}>Channel performance</span>
            </div>
            <span className="inline-flex items-center gap-1 text-[12px] font-semibold" style={{ color: "#00C853" }}>
              <ArrowUpRight className="h-3.5 w-3.5" /> +24%
            </span>
          </div>
          <div className="mt-4 grid grid-cols-3 gap-3">
            {STATS.map((s) => (
              <div key={s.k} className="rounded-xl p-3" style={{ background: "#FAFBFC", border: "1px solid #F1F5F9" }}>
                <p className="text-[11px] font-semibold" style={{ color: SLATE }}>
                  {s.k}
                </p>
                <p className="mt-1 text-[20px] font-extrabold" style={{ color: NAVY }}>
                  {s.v}
                </p>
              </div>
            ))}
          </div>
          <div
            className="mt-4 flex h-32 items-end gap-2 rounded-xl p-3"
            style={{ background: "#FAFBFC", border: "1px solid #F1F5F9" }}
          >
            {BARS.map((h, i) => (
              <div
                key={i}
                className="flex-1 rounded-t-md"
                style={{ height: `${h}%`, background: i % 2 ? "#5AA6DD" : GREEN }}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}