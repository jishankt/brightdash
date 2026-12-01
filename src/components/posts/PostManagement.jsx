import { useMemo, useState } from "react";
import { Heart, MessageCircle, Share2, BarChart3, Pencil, Trash2, Plus, RefreshCw, ArrowUpRight, Search } from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import { useSearch } from "@/components/dashboard/search-context";
import { posts as seedPosts, postStats, platformFilters } from "@/lib/dashboardData";

const TONES = {
  lilac: "bg-brand-lilac",
  lemon: "bg-brand-lemonSoft",
  mint: "bg-brand-mint",
  blush: "bg-brand-blush",
};

const MARKS = {
  linkedin: { mark: "LI", color: "#0A66C2" },
  instagram: { mark: "IG", color: "#E1306C" },
  facebook: { mark: "FB", color: "#1877F2" },
  pinterest: { mark: "PI", color: "#E60023" },
  youtube: { mark: "YT", color: "#FF0033" },
  google: { mark: "GB", color: "#1A73E8" },
};

function PlatformIcon({ k }) {
  const m = MARKS[k];
  if (!m) return null;
  return (
    <span className="grid h-5 w-5 place-items-center rounded-md text-[9px] font-bold text-white" style={{ backgroundColor: m.color }}>
      {m.mark}
    </span>
  );
}

function PostCard({ post, onDelete }) {
  return (
    <article className="surface overflow-hidden transition-transform duration-300 hover:-translate-y-0.5">
      <div className="relative">
        <img src={post.image} alt="" loading="lazy" className="h-36 w-full object-cover" />
        <span className="absolute left-2 top-2 inline-flex items-center gap-1 rounded-full bg-white/90 px-2 py-0.5 text-[10.5px] font-bold text-brand-green backdrop-blur">
          <span className="h-1.5 w-1.5 rounded-full bg-brand-green" /> Published
        </span>
        <span className="absolute right-2 top-2 rounded-full bg-brand-ink/70 px-2 py-0.5 text-[10px] font-semibold text-white backdrop-blur">
          Tap to view ↗
        </span>
      </div>
      <div className="p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1">
            {post.platforms.map((p) => (
              <PlatformIcon key={p} k={p} />
            ))}
          </div>
          <span className="text-[11px] text-muted-foreground">{post.date}</span>
        </div>
        <p className="mt-2 line-clamp-3 text-[12.5px] leading-relaxed text-brand-ink/80">{post.caption}</p>
        <div className="mt-3 flex items-center gap-3 text-[11.5px] text-muted-foreground">
          <span className="inline-flex items-center gap-1"><Heart className="h-3.5 w-3.5" /> {post.likes}</span>
          <span className="inline-flex items-center gap-1"><MessageCircle className="h-3.5 w-3.5" /> {post.comments}</span>
          <span className="inline-flex items-center gap-1"><Share2 className="h-3.5 w-3.5" /> {post.shares}</span>
          <span className="ml-auto inline-flex items-center gap-1 font-semibold text-brand-ink/60"><BarChart3 className="h-3.5 w-3.5" /> {post.reach}%</span>
        </div>
        <div className="mt-3 flex items-center gap-2">
          <button
            onClick={() => toast("Editing is next up.")}
            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-border bg-white py-2 text-[12px] font-bold text-brand-ink hover:bg-muted/60"
          >
            <Pencil className="h-3.5 w-3.5" /> Edit
          </button>
          <button
            onClick={() => onDelete(post.id)}
            className="grid h-9 w-9 place-items-center rounded-lg border border-brand-blush bg-brand-blush/40 text-brand-violet hover:bg-brand-blush"
            aria-label="Delete post"
          >
            <Trash2 className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </article>
  );
}

export default function PostManagement() {
  const { query } = useSearch();
  const [posts, setPosts] = useState(seedPosts);
  const [platform, setPlatform] = useState("all");
  const [status, setStatus] = useState("all");
  const [localSearch, setLocalSearch] = useState("");

  const filtered = useMemo(() => {
    const needle = (localSearch.trim() || query.trim()).toLowerCase();
    return posts.filter((p) => {
      if (platform !== "all" && !p.platforms.includes(platform)) return false;
      if (status !== "all" && p.status !== status) return false;
      if (needle && !p.caption.toLowerCase().includes(needle)) return false;
      return true;
    });
  }, [posts, platform, status, localSearch, query]);

  const onDelete = (id) => {
    setPosts((prev) => prev.filter((p) => p.id !== id));
    toast("Post removed from the list.");
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <div className="flex items-center gap-2.5">
            <h1 className="font-display text-[26px] font-extrabold tracking-tight text-brand-ink sm:text-[30px]">Post management</h1>
            <span className="rounded-full bg-brand-violetSoft px-2.5 py-1 text-[11.5px] font-bold text-brand-violet">{posts.length} total uploads</span>
          </div>
          <p className="mt-1 max-w-xl text-[13px] text-muted-foreground">
            Inspect, edit, reschedule, or tap any card to open its full multi-scale engagement dashboard.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={() => toast("Live sync is next up.")} className="inline-flex items-center gap-1.5 rounded-full border border-border bg-white px-3.5 py-2 text-[12.5px] font-semibold text-brand-ink hover:bg-muted/60">
            <RefreshCw className="h-3.5 w-3.5" /> Sync live data
          </button>
          <button onClick={() => toast("The composer is next up.")} className="inline-flex items-center gap-1.5 rounded-full bg-brand-violet px-3.5 py-2 text-[12.5px] font-bold text-white">
            <Plus className="h-3.5 w-3.5" /> Create new post
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">
        {postStats.map((s, i) => (
          <div key={s.label} className={cn("rise rounded-2xl p-4 sm:p-5", TONES[s.tone])} style={{ animationDelay: `${i * 50}ms` }}>
            <p className="text-[11px] font-semibold uppercase tracking-wide text-brand-ink/50">{s.label}</p>
            <p className="mt-2 font-display text-[26px] font-extrabold leading-none text-brand-ink">{s.value}</p>
            <p className="mt-2 text-[11px] text-brand-ink/45">{s.note}</p>
          </div>
        ))}
      </div>

      <section className="surface flex flex-wrap items-center gap-2 p-2.5">
        {platformFilters.map((f) => (
          <button
            key={f.key}
            onClick={() => setPlatform(f.key)}
            className={cn(
              "inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[12.5px] font-semibold transition-colors",
              platform === f.key ? "bg-brand-violet text-white" : "bg-white text-brand-ink/70 hover:bg-muted/60"
            )}
          >
            {f.name}
            <span className={cn("rounded-full px-1.5 text-[10.5px] font-bold", platform === f.key ? "bg-white/20" : "bg-muted")}>{f.count}</span>
          </button>
        ))}
      </section>

      <div className="flex flex-wrap items-center gap-2">
        <div className="relative min-w-[220px] flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input
            value={localSearch}
            onChange={(e) => setLocalSearch(e.target.value)}
            placeholder="Search posts by caption, hashtags or ID..."
            className="h-10 w-full rounded-full border border-border bg-white pl-9 pr-3 text-[13px] outline-none placeholder:text-muted-foreground/80 focus:border-brand-violet/50 focus:ring-4 focus:ring-brand-violet/10"
          />
        </div>
        <select value={status} onChange={(e) => setStatus(e.target.value)} className="h-10 rounded-full border border-border bg-white px-3 text-[12.5px] font-semibold text-brand-ink outline-none">
          <option value="all">All (394)</option>
          <option value="scheduled">Scheduled (0)</option>
          <option value="published">Published (394)</option>
        </select>
        <select className="h-10 rounded-full border border-border bg-white px-3 text-[12.5px] font-semibold text-brand-ink outline-none">
          <option>All channels</option>
          <option>Instagram</option>
          <option>Facebook</option>
        </select>
        <select className="h-10 rounded-full border border-border bg-white px-3 text-[12.5px] font-semibold text-brand-ink outline-none">
          <option>All media</option>
          <option>Image</option>
          <option>Video</option>
        </select>
      </div>

      {filtered.length === 0 ? (
        <div className="surface px-6 py-12 text-center">
          <p className="text-[14px] font-bold text-brand-ink">No posts match your filters</p>
          <p className="mt-1 text-[12.5px] text-muted-foreground">Try a different platform, status or search term.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 xl:grid-cols-4">
          {filtered.map((post) => (
            <PostCard key={post.id} post={post} onDelete={onDelete} />
          ))}
        </div>
      )}
    </div>
  );
}