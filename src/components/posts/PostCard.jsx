import { Heart, MessageCircle, Share2, TrendingUp, Pencil, Trash2 } from "lucide-react";
import { toast } from "sonner";

export default function PostCard({ post }) {
  return (
    <article className="surface overflow-hidden">
      <div className="relative h-40 w-full">
        <img src={post.img} alt={post.title} className="h-full w-full object-cover" />
        <span
          className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-white/90 px-2.5 py-1 text-[10.5px] font-bold"
          style={{ color: post.tint }}
        >
          <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: post.tint }} /> {post.platform}
        </span>
        <span className="absolute right-3 top-3 rounded-full bg-brand-lagoon px-2.5 py-1 text-[10.5px] font-bold text-white">
          {post.status}
        </span>
      </div>
      <div className="p-4">
        <p className="text-[11.5px] text-muted-foreground">{post.date}</p>
        <h3 className="mt-1 font-display text-[15px] font-extrabold leading-tight text-brand-ink">{post.title}</h3>
        <p className="mt-1.5 text-[12.5px] leading-relaxed text-brand-ink/70 line-clamp-3">{post.snippet}</p>
        <div className="mt-3 flex items-center gap-3 text-[11.5px] text-muted-foreground">
          <span className="inline-flex items-center gap-1">
            <Heart className="h-3.5 w-3.5" /> {post.likes}
          </span>
          <span className="inline-flex items-center gap-1">
            <MessageCircle className="h-3.5 w-3.5" /> {post.comments}
          </span>
          <span className="inline-flex items-center gap-1">
            <Share2 className="h-3.5 w-3.5" /> {post.shares}
          </span>
          <span className="ml-auto inline-flex items-center gap-1 text-brand-lagoon">
            <TrendingUp className="h-3.5 w-3.5" /> {post.reach}%
          </span>
        </div>
        <div className="mt-3 flex gap-2 border-t border-border pt-3">
          <button
            onClick={() => toast("Opening editor…")}
            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-border bg-white py-2 text-[12px] font-semibold text-brand-ink/80 hover:bg-muted"
          >
            <Pencil className="h-3.5 w-3.5" /> Edit
          </button>
          <button
            onClick={() => toast("Post deleted")}
            className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-destructive/20 bg-destructive/5 px-3 py-2 text-[12px] font-semibold text-destructive hover:bg-destructive/10"
          >
            <Trash2 className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </article>
  );
}