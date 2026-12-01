import { posts } from "@/lib/dashboardData";
import { Heart, MessageCircle, Share2 } from "lucide-react";

const PLATFORM_MARK = {
  linkedin: { mark: "in", color: "#0A66C2" },
  instagram: { mark: "IG", color: "#E1306C" },
  facebook: { mark: "FB", color: "#1877F2" },
  pinterest: { mark: "P", color: "#E60023" },
  youtube: { mark: "YT", color: "#FF0033" },
  google: { mark: "G", color: "#1A73E8" },
};

export default function RecentPosts() {
  const items = posts.slice(0, 3);
  return (
    <div className="surface h-full p-5">
      <h3 className="font-display text-[16px] font-extrabold tracking-tight text-foreground">Recent posts</h3>
      <p className="text-[12px] text-muted-foreground">Latest published across channels</p>
      <div className="mt-4 space-y-3">
        {items.map((p) => (
          <div key={p.id} className="flex gap-3 rounded-xl border border-border bg-muted/40 p-3">
            <div className="flex flex-wrap gap-1">
              {p.platforms.map((pl) => {
                const pm = PLATFORM_MARK[pl] ?? { mark: "?", color: "#999" };
                return (
                  <span key={pl} className="grid h-7 w-7 shrink-0 place-items-center rounded-lg text-[10px] font-bold text-white" style={{ background: pm.color }}>
                    {pm.mark}
                  </span>
                );
              })}
            </div>
            <div className="min-w-0 flex-1">
              <p className="line-clamp-2 text-[12.5px] font-medium text-foreground">{p.caption}</p>
              <p className="mt-1 text-[11px] text-muted-foreground">{p.date}</p>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-3 flex items-center gap-4 border-t border-border pt-3 text-[11.5px] text-muted-foreground">
        <span className="flex items-center gap-1"><Heart className="h-3.5 w-3.5" /> 21</span>
        <span className="flex items-center gap-1"><MessageCircle className="h-3.5 w-3.5" /> 8</span>
        <span className="flex items-center gap-1"><Share2 className="h-3.5 w-3.5" /> 6</span>
      </div>
    </div>
  );
}