import { Bold, Italic, List, Sparkles, Wand2, MessageSquare } from "lucide-react";
import { toast } from "sonner";
import { aiSuite } from "@/lib/composerData";

export default function PostEditor({ text, setText }) {
  const words = text.trim() ? text.trim().split(/\s+/).length : 0;
  const read = Math.max(1, Math.round(words / 200));

  return (
    <div className="surface p-5 sm:p-6">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-[12px]">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-mint px-2.5 py-1 font-bold text-brand-tangerine">
            <span className="h-1.5 w-1.5 rounded-full bg-brand-tangerine" /> Active
          </span>
          <span className="font-medium text-muted-foreground">llama3.1:latest</span>
        </div>
        <button
          onClick={() => toast("AI is drafting in your voice…")}
          className="inline-flex items-center gap-1.5 rounded-full bg-brand-tangerine px-3.5 py-2 text-[12.5px] font-bold text-white"
        >
          <Wand2 className="h-3.5 w-3.5" /> Write with AI
        </button>
      </div>

      <div className="mt-4 border-b border-border pb-3">
        <span className="rounded-full bg-brand-ink px-3 py-1 text-[11.5px] font-bold text-white">
          Master Post (Syncs to All)
        </span>
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-1.5">
        {[Bold, Italic, List].map((Icon, i) => (
          <button
            key={i}
            className="grid h-8 w-8 place-items-center rounded-lg border border-border bg-white text-brand-ink/70 hover:bg-muted"
          >
            <Icon className="h-4 w-4" />
          </button>
        ))}
        <span className="mx-1 h-5 w-px bg-border" />
        <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wide text-brand-ink/45">
          <Sparkles className="h-3.5 w-3.5" /> AI Suite
        </span>
        {aiSuite.map((a) => (
          <button
            key={a}
            onClick={() => toast(`AI ${a} applied`)}
            className="rounded-full border border-brand-tangerine/25 bg-brand-mint/60 px-2.5 py-1 text-[11.5px] font-semibold text-brand-tangerine hover:bg-brand-mint"
          >
            {a}
          </button>
        ))}
        <span className="mx-1 h-5 w-px bg-border" />
        <button
          onClick={() => toast("Viral hooks inserted")}
          className="rounded-full border border-border bg-white px-2.5 py-1 text-[11.5px] font-semibold text-brand-ink/70 hover:bg-muted"
        >
          Viral Hooks
        </button>
        <button
          onClick={() => toast("First comment added")}
          className="inline-flex items-center gap-1 rounded-full border border-border bg-white px-2.5 py-1 text-[11.5px] font-semibold text-brand-ink/70 hover:bg-muted"
        >
          <MessageSquare className="h-3.5 w-3.5" /> First Comment
        </button>
      </div>

      <textarea
        value={text}
        onChange={(e) => setText(e.target.value.slice(0, 3000))}
        placeholder="Write your master post… one clear idea, then a hook and a call to action."
        className="mt-3 min-h-[180px] w-full resize-y rounded-xl border border-border bg-brand-cream/40 p-4 text-[14px] leading-relaxed text-brand-ink outline-none transition-shadow placeholder:text-muted-foreground/70 focus:border-brand-tangerine/50 focus:ring-4 focus:ring-brand-tangerine/15"
      />

      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-[11.5px] text-muted-foreground">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-mint px-2.5 py-1 font-bold text-brand-lagoon">
          Grade O · Ready to write
        </span>
        <span>
          {words} words · {read}s read · {text.length}/3000
        </span>
      </div>
    </div>
  );
}