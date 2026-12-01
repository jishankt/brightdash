import { Sparkles, ExternalLink, CornerDownRight } from "lucide-react";

export default function InboxThread({ thread }) {
  const tag = thread.platform.toUpperCase();
  return (
    <div className="surface p-5">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <span className="grid h-7 w-7 place-items-center rounded-lg bg-brand-violetSoft text-brand-violet">
              <span className="text-[10px] font-extrabold">IG</span>
            </span>
            <p className="text-[11px] font-bold uppercase tracking-wide text-muted-foreground">{tag} Post</p>
            <span className="text-[11px] text-muted-foreground">· {thread.comments.length} comment{thread.comments.length > 1 ? "s" : ""}</span>
          </div>
          <p className="mt-1.5 text-[13px] text-brand-ink/75">{thread.snippet}</p>
        </div>
        <a href="#" className="inline-flex shrink-0 items-center gap-1 text-[12px] font-semibold text-brand-violet hover:underline">
          View original <ExternalLink className="h-3.5 w-3.5" />
        </a>
      </div>

      <div className="mt-4 space-y-4">
        {thread.comments.map((c, i) => (
          <div key={i} className="rounded-xl border border-border bg-brand-cream/40 p-4">
            <div className="flex items-center gap-2.5">
              <span className="grid h-8 w-8 place-items-center rounded-full bg-muted text-[11px] font-bold text-brand-ink/70">{c.initials}</span>
              <div>
                <p className="text-[13px] font-bold text-brand-ink">{c.user}</p>
                <p className="text-[11px] text-muted-foreground">{c.time}</p>
              </div>
              {c.replied && (
                <span className="ml-auto inline-flex items-center gap-1 rounded-full bg-brand-mint px-2.5 py-1 text-[11px] font-semibold text-brand-green">
                  <Sparkles className="h-3 w-3" /> Replied
                </span>
              )}
            </div>
            <p className="mt-2 text-[13.5px] text-brand-ink/85">{c.text}</p>

            <div className="mt-4 space-y-3 border-l-2 border-border pl-4">
              {c.replies.map((r, j) => (
                <div key={j}>
                  <div className="flex items-center gap-2">
                    <span className="grid h-7 w-7 place-items-center rounded-full bg-brand-violet text-[10px] font-bold text-white">{r.initials}</span>
                    <p className="text-[12.5px] font-bold text-brand-violet">{r.author}</p>
                    <span className="rounded-full bg-brand-violetSoft px-2 py-0.5 text-[10px] font-semibold text-brand-violet">Author</span>
                    <span className="text-[11px] text-muted-foreground">{r.time}</span>
                  </div>
                  <p className="mt-1 text-[13px] text-brand-ink/85">{r.text}</p>
                </div>
              ))}
              <p className="inline-flex items-center gap-1 text-[11.5px] text-muted-foreground">
                <CornerDownRight className="h-3.5 w-3.5" /> Reply in thread
              </p>
            </div>

            <div className="mt-4 flex gap-2">
              <button className="inline-flex items-center gap-1.5 rounded-full border border-brand-violet/40 px-3 py-1.5 text-[12px] font-semibold text-brand-violet hover:bg-brand-violetSoft">
                <Sparkles className="h-3.5 w-3.5" /> AI Smart Reply
              </button>
              <button className="inline-flex items-center gap-1.5 rounded-full border border-border px-3 py-1.5 text-[12px] font-semibold text-brand-ink hover:bg-muted">
                Reply Again
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}