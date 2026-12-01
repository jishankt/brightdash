import { Plus, Download } from "lucide-react";
import { workspaceMeta } from "@/lib/channelDetail";

export default function WorkspaceHeader() {
  return (
    <div className="space-y-4">
      <div className="surface flex flex-wrap items-center gap-4 p-6">
        <span className="grid h-14 w-14 place-items-center rounded-2xl bg-brand-violet text-[22px] font-extrabold text-white">K</span>
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <h2 className="font-display text-[20px] font-extrabold tracking-tight text-brand-ink">Kyle Solutions Private Limited</h2>
            <span className="rounded-full bg-brand-violetSoft px-2.5 py-1 text-[10.5px] font-bold uppercase tracking-wide text-brand-violet">Enterprise Workspace</span>
          </div>
          <p className="text-[12.5px] text-muted-foreground">Workspace ID: ws-kyle | Role: Super Admin</p>
        </div>
        <div className="ml-auto flex gap-2">
          <button className="inline-flex items-center gap-1.5 rounded-full border border-border bg-white px-4 py-2 text-[12.5px] font-semibold text-brand-ink hover:bg-muted">
            <Plus className="h-3.5 w-3.5" /> Add New Company Workspace
          </button>
          <button className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-brand-violet to-brand-indigo px-4 py-2 text-[12.5px] font-bold text-white">
            <Download className="h-3.5 w-3.5" /> Export Workspace JSON
          </button>
        </div>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {workspaceMeta.map((m) => (
          <div key={m.label} className="surface p-5">
            <p className="text-[11px] font-bold uppercase tracking-wide text-muted-foreground">{m.label}</p>
            <p className="mt-2 font-display text-[20px] font-extrabold leading-tight text-brand-ink">{m.value}</p>
          </div>
        ))}
      </div>
    </div>
  );
}