import { RefreshCw, Plus } from "lucide-react";
import { workspace } from "@/lib/dashboardData";

export default function HeroBanner() {
  return (
    <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#4F46E5] to-[#6D28D9] p-7 text-white sm:p-9">
      <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-white/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 left-10 h-48 w-48 rounded-full bg-white/10 blur-3xl" />
      <span className="relative text-[11px] font-bold uppercase tracking-[0.16em] text-white/70">Your creative control room</span>
      <h1 className="relative mt-3 font-display text-[30px] font-extrabold tracking-tight sm:text-[36px]">A good day to show up.</h1>
      <p className="relative mt-2 text-[13.5px] text-white/75">{workspace.date} · Your workspace at a glance</p>
      <div className="relative mt-6 flex flex-wrap gap-3">
        <button className="inline-flex items-center gap-2 rounded-full border border-white/40 px-4 py-2 text-[13px] font-semibold text-white hover:bg-white/10">
          <RefreshCw className="h-4 w-4" /> Sync Live Data
        </button>
        <button className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-[13px] font-bold text-[#4F46E5] hover:bg-white/90">
          <Plus className="h-4 w-4" /> Create post
        </button>
      </div>
    </div>
  );
}