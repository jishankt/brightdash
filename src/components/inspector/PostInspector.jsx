import { Link } from "@tanstack/react-router";
import { X, ArrowLeft, Pencil, Trash2, Flame, Globe } from "lucide-react";
import { cn } from "@/lib/utils";

const HORIZONS = ["Hourly (24h)", "Daily (30D)", "Weekly (12W)", "Monthly (12M)", "Yearly (Lifetime)"];
const METRICS = ["Impressions", "Total Likes", "Comments", "Link Clicks"];
const PLATFORMS = ["in LinkedIn", "Instagram", "Facebook"];

export default function PostInspector() {
  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center overflow-auto bg-brand-ink/40 p-4 backdrop-blur-sm sm:p-8">
      <div className="surface w-full max-w-5xl p-6">
        <div className="flex items-start gap-3">
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#E1306C] text-white"><span className="text-[12px] font-extrabold">IG</span></span>
          <div>
            <h2 className="font-display text-[18px] font-extrabold tracking-tight text-brand-ink">Post Analytics & Engagement Inspector</h2>
            <p className="text-[12.5px] text-muted-foreground">Published on Kyle Solutions · Multi-scale granular metrics</p>
          </div>
          <Link to="/post-management" className="ml-auto grid h-9 w-9 place-items-center rounded-lg border border-border text-muted-foreground hover:bg-muted"><X className="h-4 w-4" /></Link>
        </div>

        <div className="mt-4 flex items-center justify-between">
          <Link to="/post-management" className="inline-flex items-center gap-1.5 rounded-full border border-border bg-white px-3.5 py-2 text-[12.5px] font-semibold text-brand-ink hover:bg-muted">
            <ArrowLeft className="h-3.5 w-3.5" /> Back to Post Grid
          </Link>
          <div className="flex gap-2">
            <button className="inline-flex items-center gap-1.5 rounded-full border border-border px-3.5 py-2 text-[12.5px] font-semibold text-brand-ink hover:bg-muted"><Pencil className="h-3.5 w-3.5" /> Edit Post</button>
            <button className="inline-flex items-center gap-1.5 rounded-full border border-destructive/40 px-3.5 py-2 text-[12.5px] font-semibold text-destructive hover:bg-destructive/5"><Trash2 className="h-3.5 w-3.5" /> Delete</button>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {PLATFORMS.map((p, i) => (
            <span key={p} className={cn("rounded-full px-3.5 py-1.5 text-[12.5px] font-semibold", i === 1 ? "bg-brand-violet text-white" : "border border-border bg-white text-muted-foreground")}>{p}</span>
          ))}
        </div>

        <div className="mt-4 grid gap-5 lg:grid-cols-2">
          <div className="rounded-2xl border border-border bg-white p-5">
            <div className="flex items-center gap-2">
              <span className="grid h-10 w-10 place-items-center rounded-full bg-brand-violet text-[11px] font-bold text-white">KS</span>
              <div>
                <p className="text-[14px] font-bold text-brand-ink">Kyle Solutions <span className="text-[11px] font-medium text-muted-foreground">· 1st</span></p>
                <button className="text-[11px] font-bold text-brand-violet">+ Follow</button>
              </div>
              <span className="ml-auto inline-flex items-center gap-1 text-[11.5px] text-muted-foreground"><Globe className="h-3 w-3" /> 11/30/2026 · Edited</span>
            </div>
            <div className="mt-4 text-[13.5px] leading-relaxed text-brand-ink/85">
              <p className="font-bold">The Dark Side of Agile</p>
              <p className="mt-1.5">Agile has become a sacred cow in software development, but let's be honest, it's often an excuse for chaos dressed up as flexibility. Teams hide behind ceremonies, standups become status reports, and velocity masks the absence of real direction.</p>
              <p className="mt-2 text-brand-violet">#agile #engineering #founders #buildinpublic</p>
            </div>
            <div className="mt-4 flex gap-4 border-t border-border pt-3 text-[12px] text-muted-foreground">
              <span>👍 Like</span><span>💬 Comment</span><span>↻ Repost</span><span>➤ Send</span>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex flex-wrap gap-1.5">
              {HORIZONS.map((h, i) => (
                <span key={h} className={cn("rounded-full px-2.5 py-1 text-[11px] font-semibold", i === 4 ? "bg-brand-violet text-white" : "border border-border bg-white text-muted-foreground")}>{h}</span>
              ))}
            </div>
            <div className="grid grid-cols-2 gap-3">
              {METRICS.map((m) => (
                <div key={m} className="rounded-xl border border-border bg-white p-3">
                  <p className="text-[11px] font-bold uppercase tracking-wide text-muted-foreground">{m}</p>
                  <p className="font-display text-[24px] font-extrabold leading-none text-brand-ink">0</p>
                  <p className="text-[11px] text-muted-foreground">All-Time Lifetime</p>
                </div>
              ))}
            </div>
            <div className="rounded-xl border border-border bg-white p-3">
              <p className="text-[11px] font-bold uppercase tracking-wide text-muted-foreground">Engagement</p>
              <p className="font-display text-[24px] font-extrabold leading-none text-brand-ink">0%</p>
            </div>
            <div className="rounded-xl border border-brand-violet/30 bg-brand-violetSoft/50 p-4">
              <div className="flex items-center gap-2 text-brand-violet">
                <Flame className="h-4 w-4" />
                <p className="text-[11.5px] font-bold uppercase tracking-wide">Peak Engagement Velocity</p>
              </div>
              <p className="mt-1.5 text-[13px] text-brand-ink">This post generates peak audience interactions at 14:00</p>
              <p className="text-[11.5px] text-muted-foreground">Highest engagement platform: LinkedIn</p>
            </div>
            <div className="rounded-xl border border-border bg-white p-4">
              <p className="text-[13px] font-bold text-brand-ink">Engagement Trajectory (YEARLY)</p>
              <div className="mt-2 flex items-center gap-4 text-[11.5px]">
                <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-sm bg-brand-violet" /> Impressions</span>
                <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-sm bg-brand-green" /> Likes & Clicks</span>
              </div>
              <div className="mt-3 h-24 rounded-lg bg-muted/50" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}