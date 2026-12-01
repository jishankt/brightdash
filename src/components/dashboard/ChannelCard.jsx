export default function ChannelCard({ channel }) {
  return (
    <article className="surface group p-4 transition-transform duration-300 hover:-translate-y-0.5">
      <div className="flex items-center gap-2.5">
        <span
          className="grid h-9 w-9 shrink-0 place-items-center rounded-xl text-[11px] font-extrabold"
          style={{ backgroundColor: `${channel.tint}14`, color: channel.tint }}
        >
          {channel.mark}
        </span>
        <div className="min-w-0">
          <p className="truncate text-[13.5px] font-bold leading-tight text-brand-ink">{channel.name}</p>
          <p className="truncate text-[11.5px] text-muted-foreground">{channel.handle}</p>
        </div>
      </div>

      <dl className="mt-4 grid grid-cols-3 gap-2 border-t border-border/80 pt-3">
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
  );
}