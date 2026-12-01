import { useState } from "react";
import { Plus, RefreshCw } from "lucide-react";
import { toast } from "sonner";
import { workspace } from "@/lib/dashboardData";

const GREEN = "#10b981";

export default function OverviewHeader() {
  const [syncing, setSyncing] = useState(false);

  function sync() {
    setSyncing(true);
    toast("Syncing live data across all channels...");
    setTimeout(() => {
      setSyncing(false);
      toast.success("All channels synced. You're up to date.");
    }, 1400);
  }

  return (
    <div
      className="relative overflow-hidden rounded-[1.5rem] px-6 py-6 sm:px-8 sm:py-7"
      style={{ background: GREEN }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-16 -top-20 h-56 w-56 rounded-full opacity-30 blur-3xl"
        style={{ background: "radial-gradient(closest-side, rgba(255,255,255,0.5), rgba(255,255,255,0))" }}
      />
      <div className="relative flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-white/85">Your Creative Control Room</p>
          <h1 className="mt-1.5 font-display text-[26px] font-extrabold tracking-tight text-white sm:text-[32px]">
            A good day to show up.
          </h1>
          <p className="mt-1 text-[13.5px] font-medium text-white/85">
            {workspace.date} · Your workspace at a glance
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            onClick={sync}
            disabled={syncing}
            className="inline-flex items-center gap-2 rounded-full border border-white/40 bg-white/10 px-4 py-2.5 text-[13px] font-bold text-white backdrop-blur-sm transition-colors hover:bg-white/20 disabled:opacity-70"
          >
            <RefreshCw className={syncing ? "h-4 w-4 animate-spin" : "h-4 w-4"} /> Sync Live Data
          </button>
          <button
            onClick={() => toast("Opening Studio composer...")}
            className="inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-[13px] font-bold text-brand-ink transition-transform hover:-translate-y-0.5"
            style={{ background: "#fef08a" }}
          >
            <Plus className="h-4 w-4" /> Create post
          </button>
        </div>
      </div>
    </div>
  );
}