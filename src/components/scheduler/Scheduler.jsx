import { useState } from "react";
import { Plus, ChevronLeft, ChevronRight, Check, Clock, Sparkles, Image as ImageIcon, Layers, Video } from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

const DAYS = [
  { d: "Mon", n: 23 },
  { d: "Tue", n: 24 },
  { d: "Wed", n: 25 },
  { d: "Thu", n: 26 },
  { d: "Fri", n: 27 },
  { d: "Sat", n: 28 },
  { d: "Sun", n: 29 },
];
const TIMES = ["9 AM", "12 PM", "3 PM", "6 PM"];
const TODAY = 26;

const P = {
  instagram: { mark: "IG", color: "#E1306C" },
  linkedin: { mark: "in", color: "#0A66C2" },
  facebook: { mark: "f", color: "#1877F2" },
  pinterest: { mark: "P", color: "#E60023" },
  youtube: { mark: "YT", color: "#FF0033" },
};

const TYPE_ICON = { IMAGE: ImageIcon, CAROUSEL: Layers, VIDEO: Video };

const POSTS = [
  { day: 0, time: "9 AM", type: "IMAGE", title: "Monday motivation kickoff", platforms: ["instagram", "linkedin"], status: "scheduled" },
  { day: 0, time: "3 PM", type: "VIDEO", title: "Behind-the-scenes reel", platforms: ["instagram", "facebook"], status: "scheduled" },
  { day: 1, time: "12 PM", type: "CAROUSEL", title: "5 automation tips", platforms: ["linkedin", "facebook"], status: "scheduled" },
  { day: 1, time: "6 PM", type: "IMAGE", title: "Customer story spotlight", platforms: ["pinterest", "instagram"], status: "scheduled" },
  { day: 2, time: "9 AM", type: "IMAGE", title: "Midweek check-in", platforms: ["linkedin"], status: "pending" },
  { day: 2, time: "3 PM", type: "VIDEO", title: "Product demo short", platforms: ["instagram", "linkedin", "facebook"], status: "scheduled" },
  { day: 3, time: "12 PM", type: "CAROUSEL", title: "Founder lessons carousel", platforms: ["linkedin", "pinterest"], status: "scheduled" },
  { day: 3, time: "3 PM", type: "IMAGE", title: "Next slot preview", platforms: ["instagram", "linkedin", "facebook"], status: "scheduled" },
  { day: 4, time: "9 AM", type: "IMAGE", title: "Friday roundup", platforms: ["instagram", "facebook"], status: "pending" },
  { day: 4, time: "3 PM", type: "VIDEO", title: "Weekend prep tips", platforms: ["pinterest"], status: "scheduled" },
  { day: 5, time: "12 PM", type: "CAROUSEL", title: "Community highlights", platforms: ["instagram"], status: "pending" },
  { day: 6, time: "6 PM", type: "IMAGE", title: "Sunday reflection", platforms: ["linkedin"], status: "scheduled" },
];

const STYLE = {
  scheduled: { wrap: "bg-[#F3E5F5]", icon: Check, color: "text-brand-violet" },
  published: { wrap: "bg-[#E8F5E9]", icon: Check, color: "text-brand-green" },
  pending: { wrap: "bg-white", icon: Clock, color: "text-amber-500" },
};

function PostCard({ p }) {
  const s = STYLE[p.status];
  const Icon = TYPE_ICON[p.type];
  return (
    <div className={cn("rounded-xl border border-border/60 p-2.5 shadow-sm", s.wrap)}>
      <div className="flex items-center justify-between">
        <span className="text-[10.5px] font-bold text-muted-foreground">{p.time}</span>
        <s.icon className={cn("h-3.5 w-3.5", s.color)} />
      </div>
      <div className="mt-1.5 flex items-center gap-1.5">
        <Icon className="h-3.5 w-3.5 text-muted-foreground" />
        <span className="text-[10px] font-bold uppercase tracking-wide text-muted-foreground">{p.type}</span>
      </div>
      <p className="mt-1 line-clamp-2 text-[12px] font-semibold leading-snug text-brand-ink">{p.title}</p>
      <div className="mt-1.5 flex gap-1">
        {p.platforms.map((pl) => (
          <span key={pl} className="grid h-4 w-4 place-items-center rounded-[4px] text-[8px] font-bold text-white" style={{ background: P[pl].color }}>{P[pl].mark}</span>
        ))}
      </div>
    </div>
  );
}

export default function Scheduler() {
  const [view, setView] = useState("Week");

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="eyebrow text-brand-violet">Plan with purpose</p>
          <h1 className="font-display text-[28px] font-extrabold tracking-tight text-brand-ink sm:text-[32px]">Make space for what's next.</h1>
          <p className="mt-1 text-[13.5px] text-muted-foreground">Your whole content rhythm, in one clear view.</p>
        </div>
        <button onClick={() => toast("The composer is next up.")} className="inline-flex items-center gap-1.5 rounded-full bg-brand-violet px-4 py-2.5 text-[13px] font-bold text-white">
          <Plus className="h-4 w-4" /> Create post
        </button>
      </div>

      <div className="surface overflow-hidden">
        <div className="flex flex-wrap items-center gap-3 border-b border-border p-4">
          <div className="flex items-center gap-2">
            <button className="grid h-8 w-8 place-items-center rounded-lg border border-border text-muted-foreground hover:bg-muted"><ChevronLeft className="h-4 w-4" /></button>
            <button className="grid h-8 w-8 place-items-center rounded-lg border border-border text-muted-foreground hover:bg-muted"><ChevronRight className="h-4 w-4" /></button>
            <span className="text-[14px] font-bold text-brand-ink">November 23 – 29, 2026</span>
            <button className="rounded-full border border-border bg-white px-3 py-1.5 text-[12px] font-semibold text-brand-ink hover:bg-muted">Today</button>
          </div>
          <div className="ml-auto flex flex-wrap items-center gap-2">
            <button className="inline-flex items-center gap-1 rounded-full border border-border bg-white px-3 py-1.5 text-[12px] font-semibold text-brand-ink hover:bg-muted">All channels <ChevronRight className="h-3.5 w-3.5 rotate-90 text-muted-foreground" /></button>
            <button className="inline-flex items-center gap-1 rounded-full border border-border bg-white px-3 py-1.5 text-[12px] font-semibold text-brand-ink hover:bg-muted">Status <ChevronRight className="h-3.5 w-3.5 rotate-90 text-muted-foreground" /></button>
            <div className="flex rounded-full bg-muted p-1">
              {["Month", "Week", "List"].map((v) => (
                <button key={v} onClick={() => setView(v)} className={cn("rounded-full px-3 py-1 text-[12px] font-semibold transition-colors", view === v ? "bg-brand-violet text-white" : "text-brand-ink/60 hover:text-brand-ink")}>{v}</button>
              ))}
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <div className="min-w-[860px]">
            <div className="grid grid-cols-[70px_repeat(7,minmax(0,1fr))] border-b border-border bg-muted/30">
              <div />
              {DAYS.map((d) => (
                <div key={d.n} className="border-l border-border px-3 py-3 text-center">
                  <p className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">{d.d}</p>
                  <span className={cn("mt-1 inline-grid h-8 w-8 place-items-center rounded-full text-[14px] font-bold", d.n === TODAY ? "bg-brand-violet text-white" : "text-brand-ink")}>{d.n}</span>
                </div>
              ))}
            </div>

            {TIMES.map((t) => (
              <div key={t} className="grid grid-cols-[70px_repeat(7,minmax(0,1fr))] border-b border-border last:border-0">
                <div className="px-3 py-3 text-[12px] font-semibold text-muted-foreground">{t}</div>
                {DAYS.map((d, di) => (
                  <div key={d.n} className="min-h-[110px] border-l border-border p-2">
                    <div className="space-y-2">
                      {POSTS.filter((p) => p.day === di && p.time === t).map((p, i) => (
                        <PostCard key={i} p={p} />
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border p-4">
          <div className="flex items-center gap-4 text-[12px]">
            <span className="flex items-center gap-1.5 text-muted-foreground"><span className="h-2.5 w-2.5 rounded-full bg-brand-violet" /> Scheduled</span>
            <span className="flex items-center gap-1.5 text-muted-foreground"><span className="h-2.5 w-2.5 rounded-full bg-brand-green" /> Published</span>
          </div>
          <span className="text-[12px] text-muted-foreground">All times in IST (UTC +05:30)</span>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <div className="surface p-5">
          <p className="font-display text-[32px] font-extrabold leading-none text-brand-ink">12</p>
          <p className="mt-2 text-[13px] font-semibold text-brand-ink">posts in your queue</p>
          <p className="text-[12px] text-muted-foreground">A consistent presence, without the rush.</p>
        </div>
        <div className="surface p-5">
          <p className="font-display text-[32px] font-extrabold leading-none text-brand-ink">4:30 PM</p>
          <p className="mt-2 text-[13px] font-semibold text-brand-ink">your next publishing slot</p>
          <p className="text-[12px] text-muted-foreground">Today · Instagram, LinkedIn & Facebook</p>
        </div>
        <div className="rounded-2xl border border-brand-violet/20 bg-brand-violetSoft/60 p-5">
          <Sparkles className="h-5 w-5 text-brand-violet" />
          <p className="mt-2 text-[14px] font-bold text-brand-ink">Keep your momentum</p>
          <p className="text-[12px] text-muted-foreground">A little inspiration goes a long way.</p>
          <button onClick={() => toast("Autopilot is next up.")} className="mt-3 text-[12.5px] font-bold text-brand-violet hover:underline">Generate ideas with AI Autopilot →</button>
        </div>
      </div>
    </div>
  );
}