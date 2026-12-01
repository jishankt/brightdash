import { Plus, Play, ScrollText } from "lucide-react";
import { toast } from "sonner";

export default function FlowToolbar() {
  return (
    <div className="surface flex flex-wrap items-center gap-2.5 p-3">
      <select className="rounded-full border border-border bg-white px-3.5 py-2 text-[12.5px] font-semibold text-brand-ink">
        <option>FLOW: Custom Omnichannel Automation (4 nodes)</option>
      </select>
      <button
        onClick={() => toast("New flow")}
        className="inline-flex items-center gap-1.5 rounded-full border border-border bg-white px-3 py-2 text-[12px] font-semibold text-brand-ink/80 hover:bg-muted"
      >
        <Plus className="h-3.5 w-3.5" /> New Flow
      </button>
      <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-mint px-3 py-2 text-[12px] font-bold text-brand-lagoon">
        <span className="h-1.5 w-1.5 rounded-full bg-brand-lagoon" /> Active / Armed
      </span>
      <button
        onClick={() => toast("Opening logs")}
        className="inline-flex items-center gap-1.5 rounded-full border border-border bg-white px-3 py-2 text-[12px] font-semibold text-brand-ink/80 hover:bg-muted"
      >
        <ScrollText className="h-3.5 w-3.5" /> Logs & Traces (2)
      </button>
      <button
        onClick={() => toast("Add node")}
        className="inline-flex items-center gap-1.5 rounded-full border border-border bg-white px-3 py-2 text-[12px] font-semibold text-brand-ink/80 hover:bg-muted"
      >
        <Plus className="h-3.5 w-3.5" /> Add Node
      </button>
      <button
        onClick={() => toast("Running test flow…")}
        className="ml-auto inline-flex items-center gap-1.5 rounded-full bg-brand-tangerine px-3.5 py-2 text-[12px] font-bold text-white"
      >
        <Play className="h-3.5 w-3.5" /> Run Test Flow
      </button>
    </div>
  );
}