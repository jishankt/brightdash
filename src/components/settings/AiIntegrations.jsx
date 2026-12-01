import { Cpu } from "lucide-react";

const ITEMS = [
  { name: "Local AI Engine (Ollama)", desc: "Private, zero-cost LLM running on 127.0.0.1:11434", status: "Active (llama3.1:latest)", tone: "green" },
  { name: "Google Gemini API", desc: "Cloud AI generation fallback", status: "Not set", tone: "gray" },
  { name: "Meta Graph API (IG & FB)", desc: "OAuth 2.0 app credentials & webhook events", status: "Configured", tone: "green" },
];

const BADGE = { green: "bg-brand-mint text-brand-green", gray: "bg-muted text-muted-foreground" };

export default function AiIntegrations() {
  return (
    <section className="surface p-6">
      <div className="flex items-center gap-2">
        <span className="grid h-9 w-9 place-items-center rounded-xl bg-brand-violetSoft text-brand-violet"><Cpu className="h-4 w-4" /></span>
        <h2 className="font-display text-[16px] font-extrabold tracking-tight text-brand-ink">AI & Automation Integrations</h2>
      </div>
      <div className="mt-4 space-y-3">
        {ITEMS.map((it) => (
          <div key={it.name} className="flex flex-wrap items-center gap-3 rounded-xl border border-border p-4">
            <div className="min-w-0">
              <p className="text-[13.5px] font-bold text-brand-ink">{it.name}</p>
              <p className="text-[12.5px] text-muted-foreground">{it.desc}</p>
            </div>
            <span className={`ml-auto rounded-full px-3 py-1 text-[11.5px] font-semibold ${BADGE[it.tone]}`}>{it.status}</span>
          </div>
        ))}
      </div>
    </section>
  );
}