import { Bot, Wand2 } from "lucide-react";
import { toast } from "sonner";

export default function AutopilotQueue() {
  return (
    <section className="surface p-5 sm:p-6">
      <div className="flex items-center justify-between gap-3">
        <h2 className="font-display text-[15px] font-extrabold tracking-tight text-brand-ink">AI Scheduled Queue</h2>
        <span className="rounded-full bg-muted px-2.5 py-1 text-[11px] font-bold text-brand-ink/60">0 Upcoming</span>
      </div>
      <div className="mt-5 flex flex-col items-center gap-3 rounded-2xl border border-dashed border-border bg-brand-cream/40 px-5 py-10 text-center">
        <span className="grid h-12 w-12 place-items-center rounded-full bg-brand-mint text-brand-tangerine">
          <Bot className="h-6 w-6" />
        </span>
        <p className="font-display text-[16px] font-extrabold text-brand-ink">No AI Posts in Queue Yet</p>
        <p className="max-w-md text-[12.5px] text-muted-foreground">
          Autopilot generates posts automatically at your scheduled cadence (09:00 daily). Choose an option below to
          queue upcoming posts now.
        </p>
        <div className="mt-2 flex flex-wrap justify-center gap-2.5">
          <button
            onClick={() => toast("Drafting next post…")}
            className="inline-flex items-center gap-1.5 rounded-full bg-brand-tangerine px-4 py-2.5 text-[12.5px] font-bold text-white"
          >
            <Wand2 className="h-3.5 w-3.5" /> Next Single Post
          </button>
          <button
            onClick={() => toast("Queuing 5 posts…")}
            className="inline-flex items-center gap-1.5 rounded-full bg-brand-tangerine px-4 py-2.5 text-[12.5px] font-bold text-white"
          >
            <Wand2 className="h-3.5 w-3.5" /> Queue This Week (5)
          </button>
          <button
            onClick={() => toast("Queuing 20 posts…")}
            className="inline-flex items-center gap-1.5 rounded-full bg-brand-tangerine px-4 py-2.5 text-[12.5px] font-bold text-white"
          >
            <Wand2 className="h-3.5 w-3.5" /> Queue This Month (20)
          </button>
        </div>
      </div>
    </section>
  );
}