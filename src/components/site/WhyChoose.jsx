import { Eye, Zap, ShieldCheck } from "lucide-react";

const NAVY = "#1A1A1A";
const SLATE = "#4A4A4A";
const GREEN = "#00C853";
const PILLARS = [
  { i: Eye, t: "Real-time visibility", d: "Watch every channel update the moment a post goes live." },
  { i: Zap, t: "AI-powered productivity", d: "Autopilot drafts, schedules and queues content in your voice." },
  { i: ShieldCheck, t: "Private & self-hosted", d: "Your tokens stay on your server. Your data never leaves you." },
];
const COLS = [
  { t: "Drafting", n: 5, c: "#5AA6DD" },
  { t: "Scheduled", n: 8, c: NAVY },
  { t: "Published", n: 12, c: "#16a34a" },
  { t: "Needs review", n: 2, c: "#F59E0B" },
];

export default function WhyChoose() {
  return (
    <section id="customers" className="bg-white py-20">
      <div className="mx-auto max-w-[1080px] px-5 text-center sm:px-8">
        <p className="text-[12px] font-bold uppercase tracking-[0.16em]" style={{ color: GREEN }}>
          Why Octopus Reach
        </p>
        <h2
          className="mx-auto mt-3 max-w-2xl font-display text-[30px] font-extrabold leading-[1.1] tracking-tight sm:text-[40px]"
          style={{ color: NAVY }}
        >
          Why teams choose Octopus Reach
        </h2>

        <div
          className="mx-auto mt-10 max-w-3xl rounded-2xl bg-white p-5 text-left shadow-[0_40px_90px_-50px_rgba(10,19,48,0.45)]"
          style={{ border: "1px solid #E2E8F0" }}
        >
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {COLS.map((c) => (
              <div key={c.t} className="rounded-xl p-3" style={{ background: "#FAFBFC", border: "1px solid #F1F5F9" }}>
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-semibold uppercase tracking-wide" style={{ color: SLATE }}>
                    {c.t}
                  </span>
                  <span
                    className="grid h-5 w-5 place-items-center rounded-full text-[10px] font-bold text-white"
                    style={{ background: c.c }}
                  >
                    {c.n}
                  </span>
                </div>
                <div className="mt-3 space-y-2">
                  {[0, 1].map((j) => (
                    <div key={j} className="rounded-lg p-2" style={{ background: "#fff", border: "1px solid #F1F5F9" }}>
                      <div className="h-1.5 w-2/3 rounded-full" style={{ background: "#E2E8F0" }} />
                      <div className="mt-1.5 h-1.5 w-1/2 rounded-full" style={{ background: "#EEF2F7" }} />
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-3">
          {PILLARS.map((p) => (
            <div key={p.t} className="rounded-2xl bg-white p-6 text-left shadow-sm" style={{ border: "1px solid #E2E8F0" }}>
              <span className="grid h-11 w-11 place-items-center rounded-xl" style={{ background: "#F1F5F9" }}>
                <p.i className="h-5 w-5" style={{ color: NAVY }} />
              </span>
              <h3 className="mt-4 text-[17px] font-extrabold" style={{ color: NAVY }}>
                {p.t}
              </h3>
              <p className="mt-2 text-[14px] leading-relaxed" style={{ color: SLATE }}>{p.d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}