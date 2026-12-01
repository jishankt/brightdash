import { useState } from "react";
import { ArrowRight, Bold, Italic, List, Sparkles, Zap, Paperclip, Video, Plus, Clock, Eye } from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import { targetChannels } from "@/lib/dashboardData";
import PlatformSettings from "./PlatformSettings";
import PreviewPanel from "./PreviewPanel";

const AI_ACTIONS = ["Polish", "Grammar", "Viral", "#Tags", "AI Comments"];

export default function StudioComposer() {
  const [selected, setSelected] = useState(() => new Set(["linkedin", "instagram", "facebook", "pinterest", "youtube", "google"]));
  const [text, setText] = useState("");
  const [bold, setBold] = useState(false);
  const [italic, setItalic] = useState(false);
  const [showPreview, setShowPreview] = useState(false);

  const toggle = (key) => {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });
  };

  const words = text.trim() ? text.trim().split(/\s+/).length : 0;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-display text-[26px] font-extrabold leading-tight tracking-tight text-brand-ink sm:text-[30px]">
            Make something worth sharing.
          </h1>
          <p className="mt-1 text-[13px] text-muted-foreground">Studio composer · Draft saved just now</p>
        </div>
        <button
          onClick={() => toast("Publishing connects to your channels next.")}
          className="inline-flex items-center gap-1.5 rounded-full bg-brand-violet px-4 py-2.5 text-[13px] font-bold text-white shadow-[0_14px_28px_-16px_rgba(109,40,217,0.9)] transition-transform hover:-translate-y-0.5"
        >
          <Zap className="h-3.5 w-3.5" />
          Post now
          <ArrowRight className="h-3.5 w-3.5" />
        </button>
      </div>

      <section className="surface p-5">
        <p className="field-label mb-2.5">Target channels</p>
        <div className="flex flex-wrap gap-2">
          {targetChannels.map((ch) => {
            const active = selected.has(ch.key);
            return (
              <button
                key={ch.key}
                onClick={() => toggle(ch.key)}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[12.5px] font-semibold transition-colors",
                  active ? "border-brand-violet bg-brand-violet text-white" : "border-border bg-white text-brand-ink/70 hover:bg-muted/60"
                )}
              >
                <span className="h-2 w-2 rounded-full" style={{ backgroundColor: active ? "#fff" : ch.color }} />
                {ch.name}
              </button>
            );
          })}
        </div>
      </section>

      <section className="surface p-5">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-lilac px-2.5 py-1 text-[11px] font-bold text-brand-violet">
            <Sparkles className="h-3 w-3" /> AI Suite
          </span>
          <div className="flex flex-wrap gap-1.5">
            {AI_ACTIONS.map((a) => (
              <button
                key={a}
                onClick={() => toast(`${a} is next up.`)}
                className="rounded-full border border-border bg-white px-2.5 py-1 text-[11.5px] font-semibold text-brand-ink/70 transition-colors hover:border-brand-violet/40 hover:text-brand-violet"
              >
                {a}
              </button>
            ))}
          </div>
        </div>

        <div className="mb-2 flex items-center gap-1">
          <button
            onClick={() => setBold((b) => !b)}
            className={cn("grid h-8 w-8 place-items-center rounded-lg border text-[13px] font-bold", bold ? "border-brand-violet bg-brand-violet text-white" : "border-border bg-white text-brand-ink")}
            aria-label="Bold"
          >
            <Bold className="h-3.5 w-3.5" />
          </button>
          <button
            onClick={() => setItalic((i) => !i)}
            className={cn("grid h-8 w-8 place-items-center rounded-lg border text-[13px] italic", italic ? "border-brand-violet bg-brand-violet text-white" : "border-border bg-white text-brand-ink")}
            aria-label="Italic"
          >
            <Italic className="h-3.5 w-3.5" />
          </button>
          <button
            onClick={() => toast("Bullet list is next up.")}
            className="grid h-8 w-8 place-items-center rounded-lg border border-border bg-white text-brand-ink"
            aria-label="Bullet list"
          >
            <List className="h-3.5 w-3.5" />
          </button>
        </div>

        <textarea
          value={text}
          onChange={(e) => setText(e.target.value.slice(0, 3000))}
          placeholder="Write your post... Highlight any words and click Bold or Italic for Unicode feed formatting."
          className="min-h-[160px] w-full resize-y rounded-xl border border-border bg-brand-cream/40 p-4 text-[14px] leading-relaxed text-brand-ink outline-none transition-shadow placeholder:text-muted-foreground/80 focus:border-brand-violet/50 focus:ring-4 focus:ring-brand-violet/10"
        />

        <div className="mt-2 flex items-center justify-between text-[11.5px] text-muted-foreground">
          <span>
            Grade O · Ready to write <span className="mx-1.5 opacity-40">|</span> {words} words <span className="mx-1.5 opacity-40">|</span> 0s read
          </span>
          <span className="tabular-nums">{text.length} / 3000</span>
        </div>
      </section>

      <div className="grid gap-4 md:grid-cols-2">
        <section className="surface p-5">
          <div className="flex items-center gap-2">
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-brand-lilac text-brand-violet">
              <Paperclip className="h-4 w-4" />
            </span>
            <div>
              <p className="text-[13.5px] font-bold text-brand-ink">Images & photo carousel</p>
              <p className="text-[11.5px] text-muted-foreground">Attach 1, 2 or multiple images for gallery posts.</p>
            </div>
          </div>
          <button
            onClick={() => toast("Media upload is next up.")}
            className="mt-4 inline-flex items-center gap-1.5 rounded-lg border border-dashed border-brand-violet/40 bg-brand-violetSoft/40 px-3 py-2 text-[12.5px] font-semibold text-brand-violet"
          >
            <Plus className="h-3.5 w-3.5" /> Add
          </button>
        </section>

        <section className="surface p-5">
          <div className="flex items-center gap-2">
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-brand-blush text-brand-violet">
              <Video className="h-4 w-4" />
            </span>
            <div>
              <p className="text-[13.5px] font-bold text-brand-ink">Video & shorts</p>
              <p className="text-[11.5px] text-muted-foreground">Upload native video files or paste video URLs.</p>
            </div>
          </div>
          <button
            onClick={() => toast("Media upload is next up.")}
            className="mt-4 inline-flex items-center gap-1.5 rounded-lg border border-dashed border-brand-violet/40 bg-brand-violetSoft/40 px-3 py-2 text-[12.5px] font-semibold text-brand-violet"
          >
            <Plus className="h-3.5 w-3.5" /> Set
          </button>
        </section>
      </div>

      <PlatformSettings />

      <section className="surface p-5">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-brand-violet" />
            <p className="text-[13.5px] font-bold text-brand-ink">Accessibility & image alt text</p>
          </div>
          <div className="flex items-center gap-1.5">
            {["LinkedIn", "Facebook", "Instagram", "Pinterest"].map((p) => (
              <span key={p} className="rounded-full bg-muted px-2 py-0.5 text-[10.5px] font-semibold text-brand-ink/60">
                {p}
              </span>
            ))}
          </div>
        </div>
        <button
          onClick={() => toast("AI alt text is next up.")}
          className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-brand-violet px-3 py-1.5 text-[12px] font-bold text-white"
        >
          <Sparkles className="h-3.5 w-3.5" /> AI generate alt text
        </button>
        <textarea
          placeholder="Alt text describes your photos for people with visual impairments. E.g. Infographic showing an automated WhatsApp chat flow with instant booking confirmation..."
          className="min-h-[90px] w-full resize-y rounded-xl border border-border bg-brand-cream/40 p-3 text-[13px] text-brand-ink outline-none placeholder:text-muted-foreground/80 focus:border-brand-violet/50 focus:ring-4 focus:ring-brand-violet/10"
        />
        <p className="mt-2 text-[11px] text-muted-foreground">
          Transmitted via official APIs to LinkedIn (media.title), Facebook (alt_text_custom), Instagram (alt_text_user_provided) and Pinterest (alt_text).
        </p>
      </section>

      <section className="surface p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="field-label">Scheduled publish time (optional)</p>
          <span className="rounded-full bg-brand-lilac px-2.5 py-1 text-[11px] font-bold text-brand-violet">Next free 9:00 AM</span>
        </div>
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <input type="datetime-local" className="field max-w-[220px]" />
          <span className="text-[11.5px] text-muted-foreground">All times in UTC</span>
        </div>
        <div className="mt-3 flex items-start gap-2 rounded-xl bg-brand-mint/70 p-3 text-[12px] font-medium text-brand-green">
          <Zap className="mt-0.5 h-3.5 w-3.5 shrink-0" />
          No date chosen: Post now will publish immediately to all selected networks.
        </div>
        <div className="mt-4">
          <p className="field-label mb-2">SmartQ best times</p>
          <div className="flex flex-wrap gap-2">
            <button onClick={() => toast("Scheduling is next up.")} className="inline-flex items-center gap-1.5 rounded-full border border-border bg-white px-3 py-1.5 text-[12px] font-semibold text-brand-ink/70 hover:border-brand-violet/40 hover:text-brand-violet">
              <Clock className="h-3.5 w-3.5" /> Today 1:00 PM · Peak reach
            </button>
            <button onClick={() => toast("Scheduling is next up.")} className="inline-flex items-center gap-1.5 rounded-full border border-border bg-white px-3 py-1.5 text-[12px] font-semibold text-brand-ink/70 hover:border-brand-violet/40 hover:text-brand-violet">
              <Clock className="h-3.5 w-3.5" /> Tomorrow 9:30 AM · Engagement peak
            </button>
            <button onClick={() => toast("Scheduling is next up.")} className="inline-flex items-center gap-1.5 rounded-full border border-border bg-white px-3 py-1.5 text-[12px] font-semibold text-brand-ink/70 hover:border-brand-violet/40 hover:text-brand-violet">
              <Clock className="h-3.5 w-3.5" /> Tomorrow 5:00 PM · Evening commute
            </button>
          </div>
        </div>
        <label className="mt-4 flex items-center gap-2 text-[12.5px] font-medium text-brand-ink/70">
          <input type="checkbox" className="h-4 w-4 rounded border-border accent-brand-violet" />
          Auto-recycle as evergreen (re-queue every 30 days)
        </label>
      </section>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <span className="text-[12.5px] text-muted-foreground tabular-nums">{text.length} / 3000 characters</span>
        <div className="flex items-center gap-2.5">
          <button
            onClick={() => setShowPreview((v) => !v)}
            className="inline-flex items-center gap-1.5 rounded-full border border-border bg-white px-4 py-2.5 text-[12.5px] font-bold text-brand-ink hover:bg-muted/60"
          >
            <Eye className="h-3.5 w-3.5" /> Preview post
          </button>
          <button
            onClick={() => toast("Publishing connects to your channels next.")}
            className="inline-flex items-center gap-1.5 rounded-full bg-brand-green px-4 py-2.5 text-[12.5px] font-bold text-white shadow-[0_14px_28px_-16px_rgba(16,185,129,0.9)] transition-transform hover:-translate-y-0.5"
          >
            <Zap className="h-3.5 w-3.5" /> Post now
          </button>
        </div>
      </div>

      {showPreview ? <PreviewPanel text={text} /> : null}
    </div>
  );
}