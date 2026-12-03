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

export default function HeroDashboard() {
  return (
    <div className="relative">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-12 top-12 hidden h-[420px] w-56 -rotate-6 rounded-2xl bg-[#F2F4F7] opacity-60 blur-2xl lg:block"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-12 top-20 hidden h-[420px] w-56 rotate-6 rounded-2xl bg-[#EAF6EE] opacity-60 blur-2xl lg:block"
      />

      <div
        className="relative overflow-hidden rounded-[16px] bg-white shadow-[0_50px_100px_-50px_rgba(10,19,48,0.35)]"
        style={{ border: "1px solid #ECECF0" }}
      >
        <div className="flex items-center gap-2 px-5 py-3.5" style={{ borderBottom: "1px solid #F0F1F4" }}>
          <span className="h-3 w-3 rounded-full" style={{ background: "#FF5F57" }} />
          <span className="h-3 w-3 rounded-full" style={{ background: "#FEBC2E" }} />
          <span className="h-3 w-3 rounded-full" style={{ background: "#28C840" }} />
          <span className="mx-auto text-[12px] font-medium" style={{ color: SLATE }}>
            octopus reach · studio
          </span>
        </div>

        <div className="grid grid-cols-[150px_1fr] sm:grid-cols-[210px_1fr]">
          <aside className="flex flex-col p-5" style={{ background: SB }}>
            <div className="flex items-center gap-2.5">
              <span className="grid h-8 w-8 place-items-center rounded-lg" style={{ background: "rgba(255,255,255,0.1)" }}>
                <Sparkles className="h-4 w-4 text-white" />
              </span>
              <span className="text-[13.5px] font-bold text-white">octopus reach</span>
            </div>
            <nav className="mt-7 space-y-1">
              {NAV.map((n, i) => (
                <span
                  key={n}
                  className="flex items-center gap-2.5 rounded-lg px-3 py-2.5 text-[13px]"
                  style={i === 1 ? { background: GREEN, color: "#fff" } : { color: "rgba(255,255,255,0.65)" }}
                >
                  <span
                    className="h-1.5 w-1.5 rounded-full"
                    style={i === 1 ? { background: "#fff" } : { background: "rgba(255,255,255,0.35)" }}
                  />
                  {n}
                </span>
              ))}
            </nav>
            <div
              className="mt-auto flex items-center gap-2 rounded-lg px-3 py-2.5 text-[11.5px]"
              style={{ background: "rgba(255,255,255,0.06)", color: "rgba(255,255,255,0.7)" }}
            >
              <span className="h-2 w-2 rounded-full" style={{ background: GREEN }} /> PostgreSQL 16 · Connected
            </div>
          </aside>

          <main className="p-6 sm:p-7" style={{ background: "#FCFCFD" }}>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-[18px] font-extrabold tracking-tight" style={{ color: NAVY }}>
                  Good Morning, Kyle Solutions!
                </p>
                <p className="mt-1 text-[12.5px]" style={{ color: SLATE }}>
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
              className="mt-6 overflow-hidden rounded-[14px] p-5 text-white"
              style={{ background: "linear-gradient(120deg,#00C853,#5AA6DD)" }}
            >
              <div className="flex items-center gap-2">
                <Sparkles className="h-4 w-4" />
                <span className="text-[14px] font-bold">AI Studio & Captioning</span>
              </div>
              <p className="mt-1.5 text-[12px] text-white/85">
                Drop an image, get on-brand captions for every channel.
              </p>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {STATS.map((s) => (
                <div key={s.k} className="rounded-[14px] bg-white p-4" style={{ border: "1px solid #ECECF0" }}>
                  <p className="text-[24px] font-extrabold tracking-tight" style={{ color: NAVY }}>{s.v}</p>
                  <p className="mt-0.5 text-[11.5px]" style={{ color: SLATE }}>{s.k}</p>
                </div>
              ))}
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}