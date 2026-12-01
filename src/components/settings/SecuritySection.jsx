import { ShieldCheck, Check } from "lucide-react";

export default function SecuritySection() {
  return (
    <section className="surface p-6">
      <div className="flex items-center gap-2">
        <span className="grid h-9 w-9 place-items-center rounded-xl bg-brand-violetSoft text-brand-violet"><ShieldCheck className="h-4 w-4" /></span>
        <h2 className="font-display text-[16px] font-extrabold tracking-tight text-brand-ink">Account Security & Access Control</h2>
        <span className="ml-auto inline-flex items-center gap-1.5 rounded-full bg-brand-mint px-2.5 py-1 text-[11px] font-semibold text-brand-green">
          <span className="h-1.5 w-1.5 rounded-full bg-brand-green" /> Protected
        </span>
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-4 rounded-xl border border-border bg-brand-cream/40 p-4">
        <span className="grid h-12 w-12 place-items-center rounded-full bg-brand-violet text-[14px] font-bold text-white">KY</span>
        <div>
          <p className="text-[14px] font-bold text-brand-ink">Kyle Solutions Admin</p>
          <p className="text-[12px] text-muted-foreground">Username: admin · Role: Super Admin</p>
        </div>
        <div className="ml-auto text-right">
          <p className="text-[10.5px] font-bold uppercase tracking-wide text-muted-foreground">Algorithm</p>
          <p className="font-mono text-[13px] text-brand-ink">scrypt + HMAC-SHA256</p>
        </div>
      </div>

      <p className="mt-5 text-[13px] font-bold text-brand-ink">Change Account Password</p>
      <div className="mt-3 grid gap-3 sm:grid-cols-3">
        <input placeholder="Current Password" type="password" className="field" />
        <input placeholder="New Password (min 6 chars)" type="password" className="field" />
        <input placeholder="Confirm New Password" type="password" className="field" />
      </div>
      <button className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-brand-violet px-4 py-2 text-[12.5px] font-semibold text-white">
        Update Password <Check className="h-3.5 w-3.5" />
      </button>
    </section>
  );
}