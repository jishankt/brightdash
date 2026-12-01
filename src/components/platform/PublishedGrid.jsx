import { Heart, ArrowUpRight } from "lucide-react";
import { Image } from "@/components/ui/image";
import { posts } from "@/lib/dashboardData";

export default function PublishedGrid({ count }) {
  return (
    <section>
      <div className="mb-3 flex items-center justify-between">
        <h2 className="font-display text-[18px] font-extrabold tracking-tight text-brand-ink">Published on Kyle Solutions ({count})</h2>
        <p className="text-[12.5px] text-muted-foreground">Tap any post to open its full multi-scale engagement dashboard</p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {posts.map((p) => (
          <div key={p.id} className="surface overflow-hidden">
            <div className="relative aspect-[4/3] w-full bg-muted">
              <Image src={p.image} alt="" fittingType="fill" className="h-full w-full" />
            </div>
            <div className="p-4">
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-brand-violetSoft px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-brand-violet">Published</span>
                <span className="text-[11px] text-muted-foreground">{p.date}</span>
              </div>
              <p className="mt-2 line-clamp-3 text-[13px] leading-snug text-brand-ink/80">{p.caption}</p>
              <div className="mt-3 flex items-center justify-between">
                <span className="inline-flex items-center gap-1 text-[12px] font-medium text-muted-foreground">
                  <Heart className="h-3.5 w-3.5" /> {p.likes} Likes
                </span>
                <span className="inline-flex items-center gap-1 text-[12px] font-semibold text-brand-violet">Tap to inspect <ArrowUpRight className="h-3 w-3" /></span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}