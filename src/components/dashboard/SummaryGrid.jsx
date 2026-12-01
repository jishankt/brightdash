import { summary } from "@/lib/dashboardData";

const TONES = {
  lilac: "bg-brand-lilac",
  mint: "bg-brand-mint",
  lemon: "bg-brand-lemonSoft",
  blush: "bg-brand-blush",
};

export default function SummaryGrid() {
  return (
    <div className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">
      {summary.map((item, i) => (
        <div
          key={item.label}
          className={`rise rounded-2xl p-4 sm:p-5 ${TONES[item.tone]}`}
          style={{ animationDelay: `${60 + i * 60}ms` }}
        >
          <p className="text-[11.5px] font-semibold uppercase tracking-wide text-brand-ink/50">{item.label}</p>
          <p className="mt-2 font-display text-[30px] font-extrabold leading-none tracking-tight text-brand-ink">
            {item.value}
          </p>
          <p className="mt-2 text-[11.5px] font-medium text-brand-ink/45">{item.note}</p>
        </div>
      ))}
    </div>
  );
}