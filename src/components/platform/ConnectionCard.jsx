import { channels } from "@/lib/dashboardData";

const TITLES = {
  instagram: "Instagram Professional Dashboard",
  facebook: "Facebook Page Dashboard",
  linkedin: "LinkedIn Company Dashboard",
  google: "Google Business Dashboard",
  youtube: "YouTube Channel Dashboard",
  pinterest: "Pinterest Business Dashboard",
};

export default function ConnectionCard({ platform }) {
  const ch = channels.find((c) => c.key === platform) ?? channels[1];
  return (
    <div className="surface flex flex-wrap items-center gap-4 p-5">
      <span className="grid h-14 w-14 place-items-center rounded-2xl text-white" style={{ background: ch.tint }}>
        <span className="text-[15px] font-extrabold">{ch.mark}</span>
      </span>
      <div className="min-w-0">
        <div className="flex items-center gap-2">
          <h2 className="font-display text-[18px] font-extrabold tracking-tight text-brand-ink">{TITLES[platform] ?? ch.name}</h2>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-mint px-2.5 py-1 text-[11px] font-semibold text-brand-green">
            <span className="h-1.5 w-1.5 rounded-full bg-brand-green" /> Connected & Live
          </span>
        </div>
        <p className="text-[13px] text-muted-foreground">Kyle Solutions · {ch.handle}</p>
      </div>
      <button className="ml-auto inline-flex items-center gap-1.5 rounded-full border border-border bg-white px-4 py-2 text-[13px] font-semibold text-brand-ink hover:bg-muted">
        View Live Channel
      </button>
    </div>
  );
}