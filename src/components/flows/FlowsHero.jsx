import { Plus } from "lucide-react";
import { toast } from "sonner";

export default function FlowsHero() {
  return (
    <div className="surface flex flex-wrap items-center justify-between gap-4 px-5 py-5 sm:px-6">
      <div>
        <h1 className="font-display text-[26px] font-extrabold leading-tight tracking-tight text-brand-ink sm:text-[30px]">
          Let the routine run itself.
        </h1>
        <p className="mt-1 text-[12.5px] text-muted-foreground">
          Flow automations · Build once. Keep your rhythm going automatically.
        </p>
      </div>
      <button
        onClick={() => toast("New workflow…")}
        className="inline-flex items-center gap-1.5 rounded-full bg-brand-tangerine px-4 py-2.5 text-[12.5px] font-bold text-white"
      >
        <Plus className="h-3.5 w-3.5" /> New workflow
      </button>
    </div>
  );
}