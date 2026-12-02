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
  const isAll = platform === "all";
  const ch = isAll
    ? channels.find((c) => c.key === "linkedin") ?? channels[0]
    : channels.find((c) => c.key === platform) ?? channels[1];

  return (
    <div className="ar-card ar-rise ar-d3 flex flex-wrap items-center gap-5">
      <span className="ar-mk">{ch.mark}</span>
      <div>
        <div className="font-heading text-[20px] font-extrabold text-[#25284a]">{isAll ? "Omni-Channel Suite" : TITLES[platform] ?? ch.name}</div>
        <div className="mt-0.5 text-[14px] text-[#5d6488]">{isAll ? "All 6 connected networks" : `Kyle Solutions · ${ch.handle}`}</div>
      </div>
      {isAll && (
        <span className="ar-win ml-auto">
          <span className="ar-dot" />Optimal Posting Window: Daily Cadence between 09:00 AM - 12:00 PM
        </span>
      )}
      {!isAll && (
        <button className="ar-btn ar-pill ml-auto">View Live Channel</button>
      )}
      <span className="ar-act">
        <span className="ar-dot" />Connected & Live
      </span>
    </div>
  );
}