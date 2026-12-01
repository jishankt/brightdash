import { Check } from "lucide-react";
import { channels } from "@/lib/dashboardData";
import { channelDetail } from "@/lib/channelDetail";

export default function ChannelCards() {
  return (
    <section>
      <div className="mb-4">
        <h2 className="font-display text-[18px] font-extrabold tracking-tight text-brand-ink">Connected Platform Channels (6/6)</h2>
        <p className="text-[13px] text-muted-foreground">Manage official API connections, permanent access tokens, and syndication webhooks for this workspace.</p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {channelDetail.map((d) => {
          const ch = channels.find((c) => c.key === d.key) ?? channels[0];
          return (
            <div key={d.key} className="surface p-5">
              <div className="flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-xl text-white" style={{ background: ch.tint }}>
                  <span className="text-[12px] font-extrabold">{ch.mark}</span>
                </span>
                <div className="min-w-0">
                  <p className="text-[14px] font-bold text-brand-ink">{d.name}</p>
                  <span className="mt-0.5 inline-flex items-center gap-1.5 rounded-full bg-brand-mint px-2.5 py-0.5 text-[11px] font-semibold text-brand-green">
                    <span className="h-1.5 w-1.5 rounded-full bg-brand-green" /> {d.status}
                  </span>
                </div>
              </div>
              <p className="mt-3 text-[12.5px] leading-relaxed text-muted-foreground">{d.body}</p>
              <ul className="mt-3 space-y-1.5">
                {d.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-[12.5px] text-brand-ink/80">
                    <Check className="h-3.5 w-3.5 text-brand-green" /> {f}
                  </li>
                ))}
              </ul>
              <div className="mt-4 flex items-center justify-between border-t border-border pt-3">
                <span className="text-[11.5px] text-muted-foreground">{d.auth}</span>
                <button className="rounded-full bg-brand-violet px-3.5 py-1.5 text-[12px] font-semibold text-white">Manage / Reconnect</button>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}