import { Database, Download } from "lucide-react";

const ROWS = [
  { label: "Database Engine", value: "Atomic JSON Store (data/db.json)" },
  { label: "Total Posts Stored", value: "394 entries" },
  { label: "Scheduled Queue Count", value: "0 entries" },
  { label: "Connected Social Channels", value: "6 / 6 channels active" },
];

export default function DatabaseSection() {
  return (
    <section className="surface p-6">
      <div className="flex items-center gap-2">
        <span className="grid h-9 w-9 place-items-center rounded-xl bg-brand-violetSoft text-brand-violet"><Database className="h-4 w-4" /></span>
        <h2 className="font-display text-[16px] font-extrabold tracking-tight text-brand-ink">Database & Data Persistence</h2>
        <span className="ml-auto inline-flex items-center gap-1.5 rounded-full bg-brand-mint px-2.5 py-1 text-[11px] font-semibold text-brand-green">
          <span className="h-1.5 w-1.5 rounded-full bg-brand-green" /> Atomic & Healthy
        </span>
      </div>
      <div className="mt-5 space-y-3">
        {ROWS.map((r) => (
          <div key={r.label} className="flex items-center justify-between border-b border-border pb-3 text-[13.5px]">
            <span className="text-muted-foreground">{r.label}</span>
            <span className="font-semibold text-brand-ink">{r.value}</span>
          </div>
        ))}
      </div>
      <button className="mt-5 inline-flex items-center gap-1.5 rounded-full bg-brand-violet px-4 py-2 text-[12.5px] font-semibold text-white">
        <Download className="h-3.5 w-3.5" /> Download Database JSON Backup
      </button>
    </section>
  );
}