import { Check } from "lucide-react";
import { channels } from "@/lib/dashboardData";
import { channelDetail } from "@/lib/channelDetail";

export default function ConnectedChannels() {
  const rows = channels.map((c) => {
    const detail = channelDetail.find((d) => d.key === c.key);
    return { ...c, status: detail?.status ?? "Connected" };
  });

  return (
    <section>
      <div className="mb-3 flex items-end justify-between gap-3">
        <div>
          <h2 className="font-display text-[17px] font-extrabold tracking-tight text-brand-ink">
            Connected channels ({rows.length}/{rows.length})
          </h2>
          <p className="text-[12.5px] text-muted-foreground">
            Live API connections across every platform, with real-time metrics.
          </p>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-mint px-2.5 py-1 text-[11px] font-semibold text-brand-green">
          <span className="h-1.5 w-1.5 rounded-full bg-brand-green" /> All connected
        </span>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
        {rows.map((channel) => (
          <article key={channel.key} className="surface group p-4 transition-transform duration-300 hover:-translate-y-0.5">
            <div className="flex items-center gap-2.5">
              <span
                className="grid h-10 w-10 shrink-0 place-items-center rounded-xl text-white"
                style={{ backgroundColor: channel.tint }}
              >
                <span className="text-[12px] font-extrabold">{channel.mark}</span>
              </span>
              <div className="min-w-0">
                <p className="truncate text-[13.5px] font-bold leading-tight text-brand-ink">{channel.name}</p>
                <p className="truncate text-[11.5px] text-muted-foreground">{channel.handle}</p>
              </div>
            </div>

            <span className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-brand-mint px-2.5 py-1 text-[11px] font-semibold text-brand-green">
              <Check className="h-3 w-3" /> {channel.status}
            </span>

            <dl className="mt-3 grid grid-cols-3 gap-2 border-t border-border/80 pt-3">
              {channel.stats.map((stat) => (
                <div key={stat.label}>
                  <dt className="truncate text-[10.5px] font-semibold uppercase tracking-wide text-muted-foreground/80">
                    {stat.label}
                  </dt>
                  <dd className="mt-0.5 font-display text-[15px] font-bold text-brand-ink">{stat.value}</dd>
                </div>
              ))}
            </dl>
          </article>
        ))}
      </div>
    </section>
  );
}