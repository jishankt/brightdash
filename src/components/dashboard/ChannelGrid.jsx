import ChannelCard from "./ChannelCard";

export default function ChannelGrid({ channels, query }) {
  return (
    <section>
      <div className="mb-3 flex items-end justify-between gap-3">
        <div>
          <h2 className="font-display text-[17px] font-extrabold tracking-tight text-brand-ink">Your channels</h2>
          <p className="text-[12.5px] text-muted-foreground">Every platform, one glance</p>
        </div>
        <span className="rounded-full border border-border bg-white px-2.5 py-1 text-[11px] font-semibold text-brand-ink/60">
          {channels.length} connected
        </span>
      </div>

      {channels.length === 0 ? (
        <div className="surface px-5 py-8 text-center">
          <p className="text-[13.5px] font-semibold text-brand-ink">No channel matches “{query}”</p>
          <p className="mt-1 text-[12.5px] text-muted-foreground">Try a different name or clear the search.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
          {channels.map((channel) => (
            <ChannelCard key={channel.key} channel={channel} />
          ))}
        </div>
      )}
    </section>
  );
}