import {
  Sparkles,
  Layers,
  CalendarClock,
  Users,
  PenLine,
  ClipboardCheck,
  LineChart,
  FileText,
  CheckCircle2,
} from "lucide-react";

const NAVY = "#1A1A1A";
const SLATE = "#4A4A4A";
const GREEN = "#00C853";
const TASKS = [
  { t: "Weekly LinkedIn drops", d: "5 posts · autopilot", p: 80 },
  { t: "Instagram reel batch", d: "3 reels · queued", p: 55 },
];
const GRID = [
  { i: Sparkles, l: "AI drafting" },
  { i: Layers, l: "Channel presets" },
  { i: CalendarClock, l: "Auto-scheduling" },
  { i: Users, l: "Team workload" },
  { i: PenLine, l: "Composer" },
  { i: ClipboardCheck, l: "Approvals" },
  { i: LineChart, l: "Performance tracking" },
  { i: FileText, l: "Reports & insights" },
];

export default function FeatureWorkflow() {
  return (
    <section id="solutions" className="py-28" style={{ background: "#F8FAFC" }}>
      <div className="mx-auto max-w-[1080px] px-5 sm:px-8">
        <p className="text-[12px] font-bold uppercase tracking-[0.16em]" style={{ color: GREEN }}>
          Workflow
        </p>
        <h2
          className="mt-3 max-w-xl font-display text-[30px] font-extrabold leading-[1.1] tracking-tight sm:text-[38px]"
          style={{ color: NAVY }}
        >
          Built around your workflow
        </h2>
        <p className="mt-4 max-w-lg text-[15px] leading-relaxed" style={{ color: SLATE }}>
          From first draft to published post, Octopus Reach adapts to how your team already works.
        </p>

        <div className="mt-12 grid gap-12 lg:grid-cols-2 lg:items-center">
          <div
            className="rounded-2xl bg-white p-5 shadow-[0_30px_70px_-40px_rgba(10,19,48,0.35)]"
            style={{ border: "1px solid #E2E8F0" }}
          >
            <div className="flex items-center justify-between">
              <span className="text-[14px] font-bold" style={{ color: NAVY }}>Autopilot update</span>
              <span className="text-[11px] font-semibold" style={{ color: SLATE }}>Today</span>
            </div>
            <div className="mt-4 space-y-4">
              {TASKS.map((t) => (
                <div key={t.t}>
                  <div className="flex items-center justify-between text-[13.5px]">
                    <span className="font-semibold" style={{ color: NAVY }}>{t.t}</span>
                    <span style={{ color: SLATE }}>{t.d}</span>
                  </div>
                  <div className="mt-2 h-2 rounded-full" style={{ background: "#EEF2F7" }}>
                    <div className="h-2 rounded-full" style={{ width: `${t.p}%`, background: NAVY }} />
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-5 flex items-center gap-2 rounded-xl p-3" style={{ background: "#E8F7EE" }}>
              <CheckCircle2 className="h-4 w-4" style={{ color: "#00C853" }} />
              <span className="text-[12.5px] font-semibold" style={{ color: NAVY }}>
                8 posts queued for this week
              </span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-2">
            {GRID.map((g) => (
              <div key={g.l} className="rounded-xl bg-white p-4 shadow-sm" style={{ border: "1px solid #E2E8F0" }}>
                <span className="grid h-9 w-9 place-items-center rounded-lg" style={{ background: "#F1F5F9" }}>
                  <g.i className="h-5 w-5" style={{ color: NAVY }} />
                </span>
                <p className="mt-3 text-[13px] font-semibold" style={{ color: NAVY }}>{g.l}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}