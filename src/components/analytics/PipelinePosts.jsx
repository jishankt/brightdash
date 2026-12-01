import { Heart, MessageCircle, Repeat2, Send, Pencil, Trash2, Search } from "lucide-react";
import { Image } from "@/components/ui/image";
import { cn } from "@/lib/utils";
import { posts } from "@/lib/dashboardData";

const TAGS = {
  linkedin: { name: "LINKEDIN", color: "#0A66C2" },
  instagram: { name: "INSTAGRAM", color: "#E1306C" },
  facebook: { name: "FACEBOOK", color: "#1877F2" },
  youtube: { name: "YOUTUBE", color: "#FF0033" },
  pinterest: { name: "PINTEREST", color: "#E60023" },
  google: { name: "GBP", color: "#1A73E8" },
};

const FILTERS = ["All", "Published", "Scheduled", "Failed", "Feed", "Table"];

export default function PipelinePosts() {
  return (
    <section>
      <div className="mb-3 flex flex-wrap items-center gap-3">
        <h2 className="font-display text-[18px] font-extrabold tracking-tight text-brand-ink">Cross-Platform Pipeline</h2>
        <span className="rounded-full bg-brand-violet px-2.5 py-1 text-[11px] font-bold text-white">55 posts</span>
        <div className="ml-auto flex items-center gap-2">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
            <input placeholder="Search posts..." className="h-9 w-44 rounded-full border border-border bg-white pl-9 pr-3 text-[12.5px] outline-none focus:border-brand-violet/50" />
          </div>
          <div className="flex gap-1 rounded-full border border-border bg-white p-1">
            {FILTERS.map((f, i) => (
              <button key={f} className={cn("rounded-full px-3 py-1 text-[12px] font-semibold", i === 4 ? "bg-brand-violet text-white" : "text-muted-foreground hover:text-brand-ink")}>
                {f}
              </button>
            ))}
          </div>
        </div>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {posts.slice(0, 8).map((p) => {
          const tag = TAGS[p.platforms[0]] ?? TAGS.instagram;
          return (
            <div key={p.id} className="surface overflow-hidden">
              <div className="relative aspect-video w-full bg-muted">
                <Image src={p.image} alt="" fittingType="fill" className="h-full w-full" />
              </div>
              <div className="p-4">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="rounded-full bg-brand-mint px-2 py-0.5 text-[10px] font-bold uppercase text-brand-green">Published</span>
                  <span className="rounded-full px-2 py-0.5 text-[10px] font-bold uppercase text-white" style={{ background: tag.color }}>{tag.name}</span>
                  <span className="rounded-full bg-brand-violetSoft px-2 py-0.5 text-[10px] font-bold text-brand-violet">AI Autopilot</span>
                  <span className="ml-auto text-[11px] text-muted-foreground">{p.date}</span>
                </div>
                <p className="mt-2 text-[11.5px] font-semibold text-brand-ink/60">Kyle Solutions · @kyle.solutions</p>
                <p className="mt-1.5 line-clamp-3 text-[12.5px] leading-snug text-brand-ink/80">{p.caption}</p>
                <div className="mt-3 flex items-center gap-3 border-t border-border pt-3 text-muted-foreground">
                  <Heart className="h-4 w-4" /> <MessageCircle className="h-4 w-4" /> <Repeat2 className="h-4 w-4" /> <Send className="h-4 w-4" />
                  <div className="ml-auto flex gap-2">
                    <button className="rounded-lg border border-border px-2 py-1 text-[11px] font-semibold text-brand-ink hover:bg-muted"><Pencil className="inline h-3 w-3" /> Edit</button>
                    <button className="rounded-lg border border-border px-2 py-1 text-[11px] font-semibold text-destructive hover:bg-destructive/5"><Trash2 className="inline h-3 w-3" /> Delete</button>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}