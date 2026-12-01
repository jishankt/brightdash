export function CardShell({ title, api, tint = "#2563EB", children }) {
  return (
    <section className="surface p-5 sm:p-6" style={{ borderColor: `${tint}33` }}>
      <div className="flex items-center justify-between gap-3">
        <h3 className="font-display text-[14.5px] font-extrabold tracking-tight text-brand-ink">{title}</h3>
        <span
          className="rounded-full px-2.5 py-1 text-[10.5px] font-bold"
          style={{ backgroundColor: `${tint}14`, color: tint }}
        >
          {api}
        </span>
      </div>
      <div className="mt-4 space-y-4">{children}</div>
    </section>
  );
}

export function Field({ label, placeholder, hint }) {
  return (
    <label className="block">
      <span className="text-[12px] font-semibold text-brand-ink/70">{label}</span>
      <input
        placeholder={placeholder}
        className="mt-1.5 w-full rounded-xl border border-border bg-brand-cream/40 px-3.5 py-2.5 text-[13px] text-brand-ink outline-none transition-shadow placeholder:text-muted-foreground/70 focus:border-brand-tangerine/50 focus:ring-4 focus:ring-brand-tangerine/15"
      />
      {hint && <span className="mt-1 block text-[11px] text-muted-foreground">{hint}</span>}
    </label>
  );
}

export function SelectField({ label, value, options }) {
  return (
    <label className="block">
      <span className="text-[12px] font-semibold text-brand-ink/70">{label}</span>
      <select
        defaultValue={value}
        className="mt-1.5 w-full rounded-xl border border-border bg-white px-3.5 py-2.5 text-[13px] font-medium text-brand-ink outline-none focus:border-brand-tangerine/50 focus:ring-4 focus:ring-brand-tangerine/15"
      >
        {options.map((o) => (
          <option key={o}>{o}</option>
        ))}
      </select>
    </label>
  );
}