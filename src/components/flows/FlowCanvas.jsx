import { useState } from "react";
import { ZoomIn, ZoomOut, Maximize, Zap, Bot, Mail, Inbox } from "lucide-react";
import { flowNodes, flowEdges } from "@/lib/pagesData";

const ICONS = { Zap, Bot, Mail, Inbox };

export default function FlowCanvas() {
  const [zoom, setZoom] = useState(100);
  const W = 880;
  const H = 320;

  return (
    <section className="surface relative overflow-hidden p-0">
      <div
        className="relative h-[340px] w-full overflow-auto"
        style={{
          backgroundImage: "radial-gradient(#CBD5E1 1px, transparent 1px)",
          backgroundSize: "18px 18px",
        }}
      >
        <div
          className="relative"
          style={{ width: W, height: H, transform: `scale(${zoom / 100})`, transformOrigin: "top left" }}
        >
          <svg className="absolute inset-0 h-full w-full" viewBox={`0 0 ${W} ${H}`}>
            {flowEdges.map(([a, b], i) => {
              const na = flowNodes.find((n) => n.id === a);
              const nb = flowNodes.find((n) => n.id === b);
              const x1 = na.x + 200;
              const y1 = na.y + 36;
              const x2 = nb.x;
              const y2 = nb.y + 36;
              const mx = (x1 + x2) / 2;
              return (
                <path
                  key={i}
                  d={`M ${x1} ${y1} C ${mx} ${y1}, ${mx} ${y2}, ${x2} ${y2}`}
                  fill="none"
                  stroke="#94A3B8"
                  strokeWidth="2.5"
                />
              );
            })}
          </svg>
          {flowNodes.map((n) => {
            const Icon = ICONS[n.icon] || Zap;
            return (
              <div
                key={n.id}
                className="absolute w-[200px] rounded-2xl border border-brand-lagoon/40 bg-white p-3.5 shadow-[0_18px_40px_-24px_rgba(11,27,59,0.5)]"
                style={{ left: n.x, top: n.y }}
              >
                <div className="flex items-center gap-2.5">
                  <span className="grid h-9 w-9 place-items-center rounded-xl bg-brand-mint text-brand-tangerine">
                    <Icon className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-[12.5px] font-extrabold leading-tight text-brand-ink">{n.title}</p>
                    <p className="truncate text-[11px] text-muted-foreground">{n.sub}</p>
                  </div>
                </div>
                <p className="mt-2 border-t border-border pt-2 text-[11px] text-brand-ink/60">{n.detail}</p>
              </div>
            );
          })}
        </div>
      </div>
      <div className="absolute bottom-3 left-3 inline-flex items-center gap-1 rounded-full border border-border bg-white px-1.5 py-1 shadow-sm">
        <button
          onClick={() => setZoom((z) => Math.max(50, z - 10))}
          className="grid h-7 w-7 place-items-center rounded-full text-brand-ink/70 hover:bg-muted"
        >
          <ZoomOut className="h-4 w-4" />
        </button>
        <span className="px-1 text-[11.5px] font-bold text-brand-ink/70">{zoom}%</span>
        <button
          onClick={() => setZoom((z) => Math.min(150, z + 10))}
          className="grid h-7 w-7 place-items-center rounded-full text-brand-ink/70 hover:bg-muted"
        >
          <ZoomIn className="h-4 w-4" />
        </button>
        <button
          onClick={() => setZoom(100)}
          className="grid h-7 w-7 place-items-center rounded-full text-brand-ink/70 hover:bg-muted"
        >
          <Maximize className="h-4 w-4" />
        </button>
      </div>
    </section>
  );
}