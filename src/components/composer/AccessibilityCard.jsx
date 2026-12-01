import { Wand2 } from "lucide-react";
import { toast } from "sonner";

export default function AccessibilityCard() {
  return (
    <section className="surface p-5 sm:p-6">
      <div className="flex items-center justify-between gap-3">
        <h3 className="font-display text-[14.5px] font-extrabold tracking-tight text-brand-ink">
          Accessibility & Image Alt Text (Optional)
        </h3>
        <button
          onClick={() => toast("AI is generating alt text…")}
          className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-brand-mango to-brand-tangerine px-3.5 py-1.5 text-[11.5px] font-bold text-white"
        >
          <Wand2 className="h-3.5 w-3.5" /> AI Generate
        </button>
      </div>
      <div className="mt-3 flex flex-wrap gap-1.5">
        {["LinkedIn", "Facebook", "Instagram", "Pinterest"].map((t) => (
          <span key={t} className="rounded-full bg-brand-mint px-2.5 py-1 text-[10.5px] font-bold text-brand-tangerine">
            {t}
          </span>
        ))}
      </div>
      <textarea
        placeholder="Alt text describes your photos for people with visual impairments. E.g. Infographic showing automated WhatsApp chat flow…"
        className="mt-3 min-h-[110px] w-full resize-y rounded-xl border border-border bg-brand-cream/40 p-4 text-[13px] leading-relaxed text-brand-ink outline-none focus:border-brand-tangerine/50 focus:ring-4 focus:ring-brand-tangerine/15 placeholder:text-muted-foreground/70"
      />
      <p className="mt-2 text-[11px] text-muted-foreground">
        Transmitted via official APIs to LinkedIn (media.title), Facebook (alt_text_custom), Instagram
        (alt_text_user_provided) and Pinterest (alt_text).
      </p>
    </section>
  );
}