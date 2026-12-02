import { channels } from "@/lib/dashboardData";

const GREEN = "#10b981";

const TITLES = {
  instagram: "Instagram Professional Dashboard",
  facebook: "Facebook Page Dashboard",
  linkedin: "LinkedIn Company Dashboard",
  google: "Google Business Dashboard",
  youtube: "YouTube Channel Dashboard",
  pinterest: "Pinterest Business Dashboard",
};

export default function ConnectionCard({ platform }) {
  if (platform === "all") {
    const li = channels.find((c) => c.key === "linkedin") ?? channels[0];
    return (
      <div className="flex flex-wrap items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <span className="grid h-12 w-12 place-items-center rounded-xl text-white" style={{ background: li.tint }}>
          <span className="text-[14px] font-extrabold">{li.mark}</span>
        </span>
        <div className="min-w-0">
          <p className="font-heading text-[16px] font-extrabold tracking-tight text-slate-900">Omni-Channel Suite</p>
          <p className="text-[13px] text-slate-500">All 6 connected networks</p>
        </div>
        <p className="ml-auto inline-flex items-center gap-1.5 text-[12.5px] font-semibold" style={{ color: GREEN }}>
          <span className="h-1.5 w-1.5 rounded-full" style={{ background: GREEN }} />
          Optimal Posting Window: Daily Cadence between 09:00 AM - 12:00 PM
        </p>
      </div>
    );
  }

  const ch = channels.find((c) => c.key === platform) ?? channels[1];
  return (
    <div className="flex flex-wrap items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <span className="grid h-14 w-14 place-items-center rounded-2xl text-white" style={{ background: ch.tint }}>
        <span className="text-[15px] font-extrabold">{ch.mark}</span>
      </span>
      <div className="min-w-0">
        <div className="flex items-center gap-2">
          <h2 className="font-heading text-[18px] font-extrabold tracking-tight text-slate-900">{TITLES[platform] ?? ch.name}</h2>
          <span
            className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold"
            style={{ background: "rgba(16,185,129,0.12)", color: GREEN }}
          >
            <span className="h-1.5 w-1.5 rounded-full" style={{ background: GREEN }} /> Connected & Live
          </span>
        </div>
        <p className="text-[13px] text-slate-500">Kyle Solutions · {ch.handle}</p>
      </div>
      <button className="ml-auto inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-4 py-2 text-[13px] font-semibold text-slate-700 hover:bg-slate-50">
        View Live Channel
      </button>
    </div>
  );
}