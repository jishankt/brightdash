import { RefreshCw, Plus } from "lucide-react";
import { toast } from "sonner";

export default function PostsHero() {
  return (
    <div className="surface flex flex-wrap items-center justify-between gap-4 px-5 py-5 sm:px-6">
      <div>
        <h1 className="font-display text-[26px] font-extrabold leading-tight tracking-tight text-brand-ink sm:text-[30px]">
          Post management
        </h1>
        <p className="mt-1 text-[12.5px] text-muted-foreground">394 total uploads across every connected platform</p>
      </div>
      <div className="flex gap-2.5">
        <button
          onClick={() => toast("Syncing live data…")}
          className="inline-flex items-center gap-1.5 rounded-full border border-border bg-white px-4 py-2.5 text-[12.5px] font-semibold text-brand-ink/80 hover:bg-muted"
        >
          <RefreshCw className="h-3.5 w-3.5" /> Sync Live Data
        </button>
        <button
          onClick={() => toast("Opening composer…")}
          className="inline-flex items-center gap-1.5 rounded-full bg-brand-tangerine px-4 py-2.5 text-[12.5px] font-bold text-white"
        >
          <Plus className="h-3.5 w-3.5" /> Create New Post
        </button>
      </div>
    </div>
  );
}