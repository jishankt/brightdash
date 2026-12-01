import { AlertTriangle } from "lucide-react";

export default function DangerZone() {
  return (
    <section className="rounded-2xl border border-destructive/30 bg-destructive/5 p-6">
      <div className="flex items-center gap-2">
        <span className="grid h-9 w-9 place-items-center rounded-xl bg-destructive/10 text-destructive"><AlertTriangle className="h-4 w-4" /></span>
        <h2 className="font-display text-[16px] font-extrabold tracking-tight text-destructive">Danger Zone</h2>
      </div>
      <p className="mt-3 max-w-2xl text-[13px] text-brand-ink/70">
        Disconnecting your primary accounts removes authentication tokens and halts background automated scheduling.
      </p>
      <button className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-border bg-white px-4 py-2 text-[12.5px] font-semibold text-muted-foreground" disabled>
        Disconnect Primary LinkedIn Account
      </button>
    </section>
  );
}