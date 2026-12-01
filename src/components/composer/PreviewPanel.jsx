import { useState } from "react";
import { Zap, Eye, MapPin } from "lucide-react";
import { toast } from "sonner";
import { previewTabs } from "@/lib/composerData";
import { workspace } from "@/lib/dashboardData";
import { cn } from "@/lib/utils";

export default function PreviewPanel({ text }) {
  const [tab, setTab] = useState("Google Business");

  return (
    <section className="surface p-5 sm:p-6">
      <h3 className="font-display text-[15px] font-extrabold tracking-tight text-brand-ink">Live preview</h3>
      <div className="mt-3 flex flex-wrap gap-1.5 border-b border-border pb-2">
        {previewTabs.map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={cn(
              "rounded-full px-3 py-1.5 text-[12px] font-semibold transition-colors",
              tab === t ? "bg-brand-mint text-brand-tangerine" : "text-muted-foreground hover:bg-muted"
            )}
          >
            {t}
          </button>
        ))}
      </div>

      <div className="mt-4 rounded-2xl border border-border bg-white p-4">
        <div className="flex items-center gap-2.5">
          <span className="grid h-9 w-9 place-items-center rounded-full bg-brand-ink text-[11px] font-bold text-white">
            {workspace.initials}
          </span>
          <div>
            <p className="text-[13px] font-bold leading-tight text-brand-ink">
              {workspace.name} Private Limited
            </p>
            <p className="text-[11px] text-muted-foreground">on Google · What's new · Just now</p>
          </div>
        </div>
        <p className="mt-3 text-[13.5px] leading-relaxed text-brand-ink/80">
          {text.trim()
            ? text
            : "Type your post in the composer to preview the exact Google Business update formatting."}
        </p>
        <button className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-brand-tangerine px-4 py-2 text-[12px] font-bold text-white">
          Call now
        </button>
        <p className="mt-3 inline-flex items-center gap-1.5 text-[11px] text-muted-foreground">
          <MapPin className="h-3.5 w-3.5" /> Live on Google Search Knowledge Panel & Google Maps · Verified Profile
        </p>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <span className="text-[11.5px] text-muted-foreground">{text.length} / 3000 characters</span>
        <div className="flex gap-2.5">
          <button
            onClick={() => toast("Opening preview…")}
            className="inline-flex items-center gap-1.5 rounded-full border border-border bg-white px-4 py-2.5 text-[12.5px] font-bold text-brand-ink/80 hover:bg-muted"
          >
            <Eye className="h-3.5 w-3.5" /> Preview Post
          </button>
          <button
            onClick={() => toast("Posting now to all networks…")}
            className="inline-flex items-center gap-1.5 rounded-full bg-brand-lagoon px-4 py-2.5 text-[12.5px] font-bold text-white"
          >
            <Zap className="h-3.5 w-3.5" /> Post Now
          </button>
        </div>
      </div>
    </section>
  );
}