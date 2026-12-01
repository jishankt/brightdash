export default function DistributionCard({ items }) {
  return (
    <section className="surface p-5 sm:p-6">
      <h2 className="font-display text-[17px] font-extrabold tracking-tight text-brand-ink">Where you show up</h2>
      <p className="mt-0.5 text-[12.5px] text-muted-foreground">Live distribution of 394 published posts</p>

      {items.length === 0 ? (
        <p className="mt-6 text-[12.5px] text-muted-foreground">No channel matches your search.</p>
      ) : (
        <ul className="mt-4 space-y-3.5">
          {items.map((item) => (
            <li key={item.name}>
              <div className="flex items-center justify-between gap-2">
                <span className="flex min-w-0 items-center gap-2 text-[12.5px] font-semibold text-brand-ink">
                  <span className="h-2 w-2 shrink-0 rounded-full" style={{ backgroundColor: item.color }} />
                  <span className="truncate">{item.name}</span>
                </span>
                <span className="text-[12px] font-bold tabular-nums text-brand-ink/60">{item.value}%</span>
              </div>
              <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-muted">
                <div
                  className="h-full rounded-full transition-[width] duration-700"
                  style={{ width: `${Math.max(item.value, 3)}%`, backgroundColor: item.color }}
                />
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}