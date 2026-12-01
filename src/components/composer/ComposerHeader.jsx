import { Send } from "lucide-react";
import { toast } from "sonner";

export default function ComposerHeader() {
  return (
    <div className="surface flex flex-wrap items-center justify-between gap-4 px-5 py-5 sm:px-6">
      <div>
        <h1 className="font-display text-[26px] font-extrabold leading-tight tracking-tight text-brand-ink sm:text-[30px]">
          Make something worth sharing.
        </h1>
        <p className="mt-1 text-[12.5px] text-muted-foreground">
          Studio composer · <span className="font-semibold text-brand-tangerine">Draft saved just now</span>
        </p>
      </div>
      <button
        onClick={() => toast("Posting to all selected networks…")}
        className="inline-flex items-center gap-1.5 rounded-full bg-brand-tangerine px-5 py-2.5 text-[13px] font-bold text-white shadow-[0_14px_30px_-18px_rgba(37,99,235,0.9)] transition-transform hover:-translate-y-0.5"
      >
        <Send className="h-3.5 w-3.5" />
        Post now
      </button>
    </div>
  );
}