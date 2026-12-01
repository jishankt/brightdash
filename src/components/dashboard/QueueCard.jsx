import { CalendarPlus } from "lucide-react";
import { toast } from "sonner";

export default function QueueCard() {
  return (
    <section className="rounded-[22px] border border-brand-lagoon/20 bg-brand-mint/60 p-5 sm:p-6">
      <div className="flex items-center justify-between gap-3">
        <h2 className="font-display text-[17px] font-extrabold tracking-tight text-brand-ink">
          Next in your queue
        </h2>
        <span className="rounded-full bg-white px-2.5 py-1 text-[11.5px] font-bold text-brand-ink/70">0</span>
      </div>
      <p className="mt-2 max-w-md text-[13px] leading-relaxed text-brand-ink/60">
        Your publishing queue is clear. Schedule your next post or let AI Autopilot draft ideas in your voice.
      </p>
      <button
        onClick={() => toast("The post composer is next up.")}
        className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-brand-lagoon px-4 py-2.5 text-[12.5px] font-bold text-white transition-transform hover:-translate-y-0.5"
      >
        <CalendarPlus className="h-3.5 w-3.5" />
        Schedule a post
      </button>
    </section>
  );
}