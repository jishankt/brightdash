import { useState } from "react";
import { Search } from "lucide-react";
import PlatformFilter from "./PlatformFilter";
import PostCard from "./PostCard";
import { posts } from "@/lib/pagesData";

export default function PostGrid() {
  const [platform, setPlatform] = useState("All Platforms");
  const [q, setQ] = useState("");
  const needle = q.trim().toLowerCase();

  const visible = posts.filter(
    (p) =>
      (platform === "All Platforms" || p.platform === platform) &&
      (!needle || p.title.toLowerCase().includes(needle) || p.snippet.toLowerCase().includes(needle))
  );

  return (
    <div className="space-y-4">
      <PlatformFilter active={platform} onSelect={setPlatform} />
      <div className="surface flex flex-wrap items-center gap-3 p-3">
        <div className="flex flex-1 items-center gap-2 rounded-full border border-border bg-brand-cream/40 px-3.5 py-2">
          <Search className="h-4 w-4 text-muted-foreground" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search posts…"
            className="w-full bg-transparent text-[13px] text-brand-ink outline-none placeholder:text-muted-foreground/70"
          />
        </div>
        <div className="flex gap-1.5">
          {["All", "Scheduled", "Published"].map((f) => (
            <button
              key={f}
              className="rounded-full border border-border bg-white px-3 py-2 text-[12px] font-semibold text-brand-ink/70 hover:bg-muted"
            >
              {f}
            </button>
          ))}
        </div>
        <select className="rounded-full border border-border bg-white px-3 py-2 text-[12px] font-semibold text-brand-ink/70">
          <option>All Channels</option>
          <option>All Media</option>
        </select>
      </div>
      {visible.length === 0 ? (
        <div className="surface px-5 py-10 text-center text-[13px] text-muted-foreground">
          No posts match your filters.
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {visible.map((p) => (
            <PostCard key={p.id} post={p} />
          ))}
        </div>
      )}
    </div>
  );
}