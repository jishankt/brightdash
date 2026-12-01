import { publishingActivity } from "@/lib/platformData";

export default function PublishingActivity() {
  const { labels, data } = publishingActivity;
  const max = Math.max(...data) * 1.1;
  return (
    <div className="surface p-5">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="font-display text-[16px] font-extrabold tracking-tight text-brand-ink">14-Day Publishing Activity</h3>
          <p className="text-[12px] text-muted-foreground">Volume of posts scheduled and delivered per day</p>
        </div>
        <span className="flex items-center gap-1.5 text-[12px] font-medium text-brand-ink/70">
          <span className="h-2 w-2 rounded-full bg-brand-violet" /> Posts / Day
        </span>
      </div>
      <div className="mt-5 flex h-40 items-end gap-2">
        {data.map((v, i) => (
          <div key={labels[i]} className="flex flex-1 flex-col items-center gap-1.5">
            <div className="flex h-full w-full items-end">
              <div className="w-full rounded-t-md bg-muted" style={{ height: "100%" }}>
                <div className="w-full rounded-t-md bg-brand-violet" style={{ height: v ? `${(v / max) * 100}%` : "0%" }} />
              </div>
            </div>
            <span className="text-[9.5px] text-muted-foreground">{labels[i].split(" ")[0]}</span>
          </div>
        ))}
      </div>
    </div>
  );
}