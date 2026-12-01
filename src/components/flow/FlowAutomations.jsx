import { useState } from "react";
import { Plus, Zap, Bot, Mail, Inbox, Play, PlusCircle, FileClock, Maximize2, RotateCcw, ChevronDown } from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

const NODES = [
  { key: "cron", title: "Daily Cron Trigger", sub: "Schedule (Cron)", detail: "Cadence: daily at 10:00", icon: Zap, status: "green" },
  { key: "gpt", title: "ChatGPT (OpenAI)", sub: "AI completion", detail: "Engine: gpt-4o", icon: Bot, status: "green" },
  { key: "mail", title: "Send Mail (Email)", sub: "Outbound email", detail: "To: jishanktm214@gmail.com", icon: Mail, status: "green" },
  { key: "inbound", title: "Inbound Mail", sub: "Trigger", detail: "Filter: All inbound", icon: Inbox, status: "grey" },
];

function Connector() {
  return (
    <svg width="64" height="24" viewBox="0 0 64 24" className="shrink-0 self-center">
      <path d="M2 12 H54" stroke="#14b8a6" strokeWidth="2" fill="none" />
      <path d="M48 6 L58 12 L48 18" stroke="#14b8a6" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function FlowAutomations() {
  const [zoom, setZoom] = useState(1);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-display text-[26px] font-extrabold tracking-tight text-brand-ink sm:text-[30px]">
            Let the routine run itself.
          </h1>
          <p className="mt-1 text-[13px] text-muted-foreground">Flow automations · Build once. Keep your rhythm going automatically.</p>
        </div>
        <button
          onClick={() => toast("The flow builder is next up.")}
          className="inline-flex items-center gap-1.5 rounded-full bg-brand-violet px-4 py-2.5 text-[13px] font-bold text-white"
        >
          <Plus className="h-3.5 w-3.5" /> New workflow
        </button>
      </div>

      <div className="surface flex flex-wrap items-center gap-2 p-2.5">
        <button className="inline-flex items-center gap-1.5 rounded-full border border-border bg-white px-3 py-1.5 text-[12.5px] font-semibold text-brand-ink hover:bg-muted/60">
          Flow: Custom Omnichannel Automation (4 nodes)
          <ChevronDown className="h-3.5 w-3.5" />
        </button>
        <button onClick={() => toast("The flow builder is next up.")} className="inline-flex items-center gap-1.5 rounded-full border border-border bg-white px-3 py-1.5 text-[12.5px] font-semibold text-brand-ink hover:bg-muted/60">
          <Plus className="h-3.5 w-3.5" /> New flow
        </button>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-brand-green/40 bg-brand-mint/60 px-2.5 py-1 text-[11.5px] font-bold text-brand-green">
          <span className="h-1.5 w-1.5 rounded-full bg-brand-green" /> Active / Armed
        </span>
        <div className="ml-auto flex items-center gap-2">
          <button onClick={() => toast("Logs are next up.")} className="inline-flex items-center gap-1.5 rounded-full border border-border bg-white px-3 py-1.5 text-[12px] font-semibold text-brand-ink/70 hover:bg-muted/60">
            <FileClock className="h-3.5 w-3.5" /> Logs & traces (2)
          </button>
          <button onClick={() => toast("The node editor is next up.")} className="inline-flex items-center gap-1.5 rounded-full bg-brand-ink px-3 py-1.5 text-[12px] font-bold text-white">
            <PlusCircle className="h-3.5 w-3.5" /> Add node
          </button>
          <button onClick={() => toast("Test run is next up.")} className="inline-flex items-center gap-1.5 rounded-full bg-brand-violet px-3 py-1.5 text-[12px] font-bold text-white">
            <Play className="h-3.5 w-3.5" /> Run test flow
          </button>
        </div>
      </div>

      <section className="surface relative overflow-hidden p-4">
        <div
          className="relative flex min-h-[420px] items-center justify-center rounded-xl"
          style={{
            backgroundImage: "radial-gradient(#cbd5e1 1.2px, transparent 1.2px)",
            backgroundSize: "22px 22px",
          }}
        >
          <div
            className="flex items-stretch gap-0 transition-transform duration-200"
            style={{ transform: `scale(${zoom})` }}
          >
            {NODES.map((n, i) => (
              <div key={n.key} className="flex items-stretch">
                <div className="w-[200px] rounded-xl border border-[#14b8a6]/40 bg-white p-4 shadow-sm">
                  <div className="flex items-center gap-2.5">
                    <span className="grid h-9 w-9 place-items-center rounded-lg bg-brand-lilac text-brand-violet">
                      <n.icon className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-[13px] font-bold text-brand-ink">{n.sub}</p>
                      <p className="truncate text-[11px] text-muted-foreground">{n.title}</p>
                    </div>
                  </div>
                  <p className="mt-3 rounded-lg bg-muted/60 px-2.5 py-1.5 text-[11.5px] font-medium text-brand-ink/70">{n.detail}</p>
                  <div className="mt-3 flex items-center gap-1.5">
                    <span className={cn("h-2 w-2 rounded-full", n.status === "green" ? "bg-brand-green" : "bg-muted-foreground/50")} />
                    <span className="text-[10.5px] font-semibold text-muted-foreground">{n.status === "green" ? "Connected" : "Endpoint"}</span>
                  </div>
                </div>
                {i < NODES.length - 1 ? <Connector /> : null}
              </div>
            ))}
          </div>

          <div className="absolute bottom-4 left-4 flex items-center gap-1 rounded-xl border border-border bg-white px-1.5 py-1 shadow-sm">
            <button onClick={() => setZoom((z) => Math.min(1.5, z + 0.1))} className="grid h-7 w-7 place-items-center rounded-lg text-brand-ink hover:bg-muted" aria-label="Zoom in">+</button>
            <button onClick={() => setZoom((z) => Math.max(0.6, z - 0.1))} className="grid h-7 w-7 place-items-center rounded-lg text-brand-ink hover:bg-muted" aria-label="Zoom out">−</button>
            <button onClick={() => setZoom(1)} className="grid h-7 w-7 place-items-center rounded-lg text-brand-ink hover:bg-muted" aria-label="Reset zoom"><RotateCcw className="h-3.5 w-3.5" /></button>
            <span className="px-1 text-[11px] font-semibold tabular-nums text-muted-foreground">{Math.round(zoom * 100)}%</span>
            <button className="grid h-7 w-7 place-items-center rounded-lg text-brand-ink hover:bg-muted" aria-label="Fit"><Maximize2 className="h-3.5 w-3.5" /></button>
          </div>
        </div>
      </section>
    </div>
  );
}