const METRICS = [
  { label: "Needs Reply", value: "0", tone: "orange" },
  { label: "Answered & Replied", value: "0", tone: "green" },
  { label: "Average Response Velocity", value: "3.2m", tone: "neutral" },
  { label: "Contextual AI Drafts", value: "Ready", tone: "neutral" },
];

const STYLES = {
  orange: "bg-[#FFF7ED] text-[#F97316]",
  green: "bg-[#F0FDF4] text-[#16A34A]",
  neutral: "bg-muted text-brand-ink",
};

export default function InboxMetrics() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {METRICS.map((m) => (
        <div key={m.label} className="surface p-5">
          <p className="text-[11px] font-bold uppercase tracking-wide text-muted-foreground">{m.label}</p>
          <p className="mt-2 font-display text-[26px] font-extrabold leading-none text-brand-ink">{m.value}</p>
          <span className={`mt-3 inline-block rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${STYLES[m.tone]}`}>Live</span>
        </div>
      ))}
    </div>
  );
}