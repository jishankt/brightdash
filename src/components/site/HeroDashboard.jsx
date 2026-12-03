import { ArrowRight, Sparkles } from "lucide-react";

const NAVY = "#1A1A1A";
const SLATE = "#4A4A4A";
const GREEN = "#00C853";
const SB = "#0F172A";

const NAV = ["Overview", "AI Autopilot", "Studio Composer", "Engagement Inbox", "Analytics"];
const STATS = [
  { k: "Published", v: "191" },
  { k: "Scheduled", v: "14" },
  { k: "AI Drafts", v: "8" },
  { k: "Inbox", v: "23" },
];
const CHARTS = [
  { label: "Reach", bars: [40, 65, 52, 80, 60, 72, 90] },
  { label: "Engagement", bars: [55, 40, 70, 50, 85, 60, 75] },
  { label: "Clicks", bars: [30, 50, 45, 60, 55, 70, 65] },
  { label: "Followers", bars: [60, 55, 70, 65, 80, 75, 90] },
];

export default function HeroDashboard() {
  return (
    <div className="relative">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-10 top-10 hidden h-[420px] w-56 -rotate-6 rounded-2xl bg-[#F1F3F5] opacity-70 blur-xl lg:block"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-10 top-16 hidden h-[420px] w-56 rotate-6 rounded-2xl bg-[#EAF6EE] opacity-70 blur-xl lg:block"
      />

      <div
        className="relative overflow-hidden rounded-2xl bg-white shadow-[0_40px_90px_-40px_rgba(10,19,48,0.45)]"
        style={{ border: "1px solid #E0E0E0" }}
      >
        <div className="flex items-center gap-2 px-4 py-3" style={{ borderBottom: "1px solid #EEE" }}>
          <span className="h-3 w-3 rounded-full" style={{ background: "#FF5F57" }} />
          <span className="h-3 w-3 rounded-full" style={{ background: "#FEBC2E" }} />
          <span className="h-3 w-3 rounded-full" style={{ background: "#28C840" }} />
          <span className="mx-auto text-[12px] font-medium" style={{ color: SLATE }}>
            octopus reach · studio
          </span>
        </div>

        <div className="grid grid-cols-[150px_1fr] sm:grid-cols-[200px_1fr]">
          <aside className="flex flex-col p-4" style={{ background: SB }}>
            <div className="flex items-center gap-2">
              <span className="grid h-7 w-7 place-items-center rounded-lg" style={{ background: "rgba(255,255,255,0.1)" }}>
                <Sparkles className="h-4 w-4 text-white" />
              </span>
              <span className="text-[13px] font-bold text-white">octopus reach</span>
            </div>
            <nav className="mt-5 space-y-1">
              {NAV.map((n, i) => (
                <span
                  key={n}
                  className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-[12.5px]"
                  style={i === 1 ? { background: GREEN, color: "#fff" } : { color: "rgba(255,255,255,0.7)" }}
                >
                  <span
                    className="h-1.5 w-1.5 rounded-full"
                    style={i === 1 ? { background: "#fff" } : { background: "rgba(255,255,255,0.4)" }}
                  />
                  {n}
                </span>
              ))}
            </nav>
            <div
              className="mt-auto flex items-center gap-2 rounded-lg px-3 py-2 text-[11px]"
              style={{ background: "rgba(255,255,255,0.06)", color: "rgba(255,255,255,0.7)" }}
            >
              <span className="h-2 w-2 rounded-full" style={{ background: GREEN }} /> PostgreSQL 16 · Connected
            </div>
          </aside>

          <main className="p-5" style={{ background: "#FAFBFC" }}>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-[17px] font-extrabold" style={{ color: NAVY }}>
                  Good Morning, Kyle Solutions!
                </p>
                <p className="text-[12px]" style={{ color: SLATE }}>
                  Here's what's happening across your channels today.
                </p>
              </div>
              <button
                className="inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-[12.5px] font-bold text-white"
                style={{ background: GREEN }}
              >
                Create New Content <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>

            <div
              className="mt-4 overflow-hidden rounded-xl p-4 text-white"
              style={{ background: "linear-gradient(120deg,#00C853,#5AA6DD)" }}
            >
              <div className="flex items-center gap-2">
                <Sparkles className="h-4 w-4" />
                <span className="text-[13px] font-bold">AI Studio & Captioning</span>
              </div>
              <p className="mt-1 text-[11.5px] text-white/85">
                Drop an image, get on-brand captions for every channel.
              </p>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {CHARTS.map((c, i) => (
                <div key={c.label} className="rounded-xl bg-white p-3" style={{ border: "1px solid #EEE" }}>
                  <p className="text-[10.5px] font-semibold" style={{ color: SLATE }}>{c.label}</p>
                  <div className="mt-2 flex h-12 items-end gap-1">
                    {c.bars.map((h, j) => (
                      <div
                        key={j}
                        className="flex-1 rounded-t"
                        style={{ height: `${h}%`, background: i % 2 ? GREEN : "#5AA6DD" }}
                      />
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {STATS.map((s) => (
                <div key={s.k} className="rounded-xl bg-white p-3" style={{ border: "1px solid #EEE" }}>
                  <p className="text-[20px] font-extrabold" style={{ color: NAVY }}>{s.v}</p>
                  <p className="text-[11px]" style={{ color: SLATE }}>{s.k}</p>
                </div>
              ))}
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}