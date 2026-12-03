import { Link } from "@tanstack/react-router";
import { ArrowRight, CalendarCheck, Sparkles, TrendingUp } from "lucide-react";
import { Image } from "@/components/ui/image";

const NAVY = "#0A1330";
const SLATE = "#64748B";

const HILLS =
  "https://media.base44.com/images/public/6b0e5fbf28924157bd6f576e/8bd14ffb7a6437bc4e1c841bd38de0b4_generated_image.png";

const ROWS = [
  { ch: "LinkedIn", post: "Engineering culture, part 3", status: "Scheduled", time: "Today · 09:00", color: "#0A66C2", badge: "#16a34a" },
  { ch: "Instagram", post: "Behind the build — reel", status: "Published", time: "Yesterday", color: "#E1306C", badge: NAVY },
  { ch: "YouTube", post: "Bootstrapping a SaaS short", status: "On track", time: "Fri · 18:00", color: "#FF0000", badge: "#F59E0B" },
  { ch: "Pinterest", post: "Clean architecture pin", status: "Drafting", time: "Auto", color: "#BD081C", badge: SLATE },
];

export default function FlyntHero() {
  return (
    <section className="bg-white pt-10 pb-16">
      <div className="mx-auto max-w-[1080px] px-5 text-center sm:px-8">
        <p className="text-[14px] font-medium" style={{ color: SLATE }}>
          Content publishing for modern teams
        </p>
        <h1
          className="mx-auto mt-4 max-w-[820px] font-display text-[40px] font-extrabold leading-[1.06] tracking-tight sm:text-[54px]"
          style={{ color: NAVY }}
        >
          Everything your team needs to publish everywhere.
        </h1>
        <p className="mx-auto mt-5 max-w-[600px] text-[16px] leading-relaxed" style={{ color: SLATE }}>
          Plan content, collaborate seamlessly, and publish across every channel in one calm, private workspace built for modern teams.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            to="/overview"
            className="inline-flex items-center gap-1.5 rounded-full px-6 py-3 text-[14px] font-semibold text-white transition-transform hover:-translate-y-0.5"
            style={{ background: NAVY }}
          >
            Start Free Trial <ArrowRight className="h-4 w-4" />
          </Link>
          <button
            className="inline-flex items-center gap-1.5 rounded-full border px-6 py-3 text-[14px] font-semibold transition-colors hover:bg-black/[0.03]"
            style={{ borderColor: "#E2E8F0", color: NAVY }}
          >
            Book a demo
          </button>
        </div>
      </div>

      {/* visual */}
      <div className="relative mx-auto mt-12 max-w-[1040px] px-5 sm:px-8">
        <div
          className="relative h-[300px] overflow-hidden rounded-[20px] shadow-[0_40px_90px_-40px_rgba(10,19,48,0.45)] sm:h-[440px]"
          style={{ border: "1px solid #E2E8F0" }}
        >
          <Image src={HILLS} alt="" fittingType="fill" className="absolute inset-0 h-full w-full object-cover" />
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{ background: "linear-gradient(180deg, rgba(255,255,255,0) 30%, rgba(255,255,255,0.35) 100%)" }}
          />

          {/* floating stat card */}
          <div
            className="absolute left-3 top-3 flex items-center gap-3 rounded-2xl bg-white px-4 py-3 shadow-[0_18px_40px_-18px_rgba(10,19,48,0.4)] sm:left-6 sm:top-6"
            style={{ border: "1px solid #E2E8F0" }}
          >
            <span className="grid h-9 w-9 place-items-center rounded-xl" style={{ background: "#E8F7EE" }}>
              <TrendingUp className="h-5 w-5" style={{ color: "#16a34a" }} />
            </span>
            <span>
              <span className="block text-[15px] font-extrabold leading-none" style={{ color: NAVY }}>
                50+ posts
              </span>
              <span className="text-[11px] font-medium" style={{ color: SLATE }}>
                published this month
              </span>
            </span>
          </div>

          {/* notification */}
          <div
            className="absolute right-3 top-14 flex items-center gap-2.5 rounded-xl bg-white px-3.5 py-2.5 shadow-[0_18px_40px_-18px_rgba(10,19,48,0.4)] sm:right-6 sm:top-20"
            style={{ border: "1px solid #E2E8F0" }}
          >
            <span className="grid h-8 w-8 place-items-center rounded-lg" style={{ background: "#EEF2FF" }}>
              <Sparkles className="h-4 w-4" style={{ color: NAVY }} />
            </span>
            <span>
              <span className="block text-[12px] font-bold leading-tight" style={{ color: NAVY }}>
                New draft ready
              </span>
              <span className="text-[10.5px]" style={{ color: SLATE }}>
                from Autopilot
              </span>
            </span>
          </div>

          {/* pipeline table card */}
          <div className="absolute inset-x-3 bottom-3 sm:inset-x-10 sm:bottom-8">
            <div
              className="overflow-hidden rounded-2xl bg-white shadow-[0_24px_60px_-24px_rgba(10,19,48,0.4)]"
              style={{ border: "1px solid #E2E8F0" }}
            >
              <div
                className="flex items-center justify-between px-5 py-3.5"
                style={{ borderBottom: "1px solid #EEF1F5" }}
              >
                <div className="flex items-center gap-2">
                  <span className="grid h-7 w-7 place-items-center rounded-lg" style={{ background: "#F1F5F9" }}>
                    <CalendarCheck className="h-4 w-4" style={{ color: NAVY }} />
                  </span>
                  <span className="text-[13.5px] font-bold" style={{ color: NAVY }}>
                    Publishing pipeline
                  </span>
                </div>
                <span className="text-[11px] font-semibold" style={{ color: SLATE }}>
                  This week
                </span>
              </div>
              <div
                className="hidden grid-cols-[1.3fr_1.7fr_0.8fr_1fr] gap-2 px-5 py-2 text-[11px] font-semibold uppercase tracking-wide sm:grid"
                style={{ color: SLATE, background: "#FAFBFC" }}
              >
                <span>Channel</span>
                <span>Post</span>
                <span>Status</span>
                <span>Time</span>
              </div>
              {ROWS.map((r) => (
                <div
                  key={r.post}
                  className="grid grid-cols-[1.3fr_1.7fr_0.8fr_1fr] items-center gap-2 px-5 py-3 text-[13px]"
                  style={{ borderTop: "1px solid #F1F5F9" }}
                >
                  <span className="flex items-center gap-2 truncate font-semibold" style={{ color: NAVY }}>
                    <span className="h-2.5 w-2.5 shrink-0 rounded-full" style={{ background: r.color }} />
                    {r.ch}
                  </span>
                  <span className="truncate" style={{ color: SLATE }}>
                    {r.post}
                  </span>
                  <span
                    className="inline-flex w-fit items-center rounded-full px-2.5 py-0.5 text-[11px] font-bold text-white"
                    style={{ background: r.badge }}
                  >
                    {r.status}
                  </span>
                  <span style={{ color: SLATE }}>{r.time}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}