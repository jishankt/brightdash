import { Search, Download, RotateCcw, Pencil, Trash2 } from "lucide-react";
import { posts } from "@/lib/dashboardData";

const TAGS = {
  linkedin: { name: "LinkedIn", color: "#0A66C2" },
  instagram: { name: "Instagram", color: "#E1306C" },
  facebook: { name: "Facebook", color: "#1877F2" },
  youtube: { name: "YouTube", color: "#FF0033" },
  pinterest: { name: "Pinterest", color: "#E60023" },
  google: { name: "GBP", color: "#1A73E8" },
};

const ERRORS = {
  p2: "Published with partial warnings: LinkedIn returned 426: Instagram requires an image or video attachment to publish.",
  p4: "Published with partial warnings: LinkedIn returned 426: Pinterest requires an image URL.",
  p1: "Published with partial warnings: LinkedIn returned 426: Instagram requires an image or video attachment to publish.",
};

export default function HistoryTable() {
  return (
    <div className="surface overflow-hidden">
      <div className="flex flex-wrap items-center gap-3 border-b border-border p-4">
        <p className="font-display text-[15px] font-extrabold text-brand-ink">Published Logs & History <span className="text-muted-foreground">(394 Records)</span></p>
        <div className="ml-auto flex flex-wrap items-center gap-2">
          <input placeholder="FROM: dd-mm-yyyy" className="h-9 w-32 rounded-lg border border-border bg-white px-3 text-[12px] text-brand-ink outline-none" />
          <input placeholder="TO: dd-mm-yyyy" className="h-9 w-32 rounded-lg border border-border bg-white px-3 text-[12px] text-brand-ink outline-none" />
          <div className="relative">
            <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
            <input placeholder="Search logs..." className="h-9 w-40 rounded-lg border border-border bg-white pl-8 pr-3 text-[12px] outline-none" />
          </div>
          <button className="h-9 rounded-lg border border-border bg-white px-3 text-[12px] font-semibold text-brand-ink">All Channels</button>
          <button className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-brand-violet px-3 text-[12px] font-semibold text-white"><Download className="h-3.5 w-3.5" /> Export</button>
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left text-[13px]">
          <thead className="bg-muted/60 text-[11px] uppercase tracking-wide text-muted-foreground">
            <tr>
              <th className="px-4 py-3 font-semibold">Post</th>
              <th className="px-4 py-3 font-semibold">Platforms</th>
              <th className="px-4 py-3 font-semibold">Timestamp</th>
              <th className="px-4 py-3 font-semibold">Status</th>
              <th className="px-4 py-3 font-semibold">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {posts.map((p) => (
              <tr key={p.id} className="align-top">
                <td className="max-w-[280px] px-4 py-3">
                  <p className="line-clamp-2 text-brand-ink/85">{p.caption}</p>
                  {ERRORS[p.id] && (
                    <p className="mt-1.5 text-[11.5px] text-destructive">Error: {ERRORS[p.id]}</p>
                  )}
                </td>
                <td className="px-4 py-3">
                  <div className="flex flex-wrap gap-1">
                    {p.platforms.map((pl) => {
                      const t = TAGS[pl] ?? TAGS.instagram;
                      return <span key={pl} className="rounded-full px-2 py-0.5 text-[10px] font-bold text-white" style={{ background: t.color }}>{t.name}</span>;
                    })}
                  </div>
                </td>
                <td className="whitespace-nowrap px-4 py-3 text-muted-foreground">{p.date}</td>
                <td className="px-4 py-3">
                  <span className="rounded-full bg-[#e0f2fe] px-2.5 py-1 text-[11px] font-semibold text-[#075985]">Published</span>
                </td>
                <td className="px-4 py-3">
                  <div className="flex gap-1.5">
                    <button className="inline-flex items-center gap-1 rounded-lg border border-border px-2 py-1 text-[11px] font-semibold text-brand-ink hover:bg-muted"><RotateCcw className="h-3 w-3" /> Re-Queue</button>
                    <button className="rounded-lg border border-border px-2 py-1 text-[11px] font-semibold text-brand-ink hover:bg-muted"><Pencil className="h-3 w-3" /></button>
                    <button className="rounded-lg border border-border px-2 py-1 text-[11px] font-semibold text-destructive hover:bg-destructive/5"><Trash2 className="h-3 w-3" /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}