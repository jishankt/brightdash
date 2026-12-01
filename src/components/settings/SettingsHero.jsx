import { Check } from "lucide-react";

export default function SettingsHero() {
  return (
    <div className="flex flex-wrap items-end justify-between gap-3">
      <div>
        <h1 className="font-display text-[30px] font-extrabold tracking-tight text-brand-ink">A workspace that feels like yours.</h1>
        <p className="text-[13.5px] text-muted-foreground">Workspace settings · Preferences, privacy and self-hosting controls.</p>
      </div>
      <button className="inline-flex items-center gap-1.5 rounded-full bg-brand-violet px-5 py-2.5 text-[13px] font-bold text-white">
        Save changes <Check className="h-4 w-4" />
      </button>
    </div>
  );
}