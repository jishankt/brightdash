import { postStats } from "@/lib/pagesData";

const TONE = {
  ink: "text-brand-ink",
  amber: "text-brand-mango",
  green: "text-brand-lagoon",
  red: "text-destructive",
};

export default function PostStats() {
  return (
    <div className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">
      {postStats.map((s) => (
        <div key={s.label} className="surface p-5">
          <p className="text-[11.5px] font-semibold uppercase tracking-wide text-brand-ink/50">{s.label}</p>
          <p className={`mt-2 font-display text-[30px] font-extrabold leading-none tracking-tight ${TONE[s.tone]}`}>
            {s.value}
          </p>
          <p className="mt-2 text-[11.5px] text-muted-foreground">{s.note}</p>
        </div>
      ))}
    </div>
  );
}