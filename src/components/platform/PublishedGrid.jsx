import { Heart, ArrowUpRight } from "lucide-react";
import { Image } from "@/components/ui/image";
import { posts } from "@/lib/dashboardData";

export default function PublishedGrid({ count }) {
  return (
    <section className="ar-rise ar-d6">
      <div className="mb-3 flex items-center justify-between">
        <h2 className="font-heading text-[20px] font-extrabold tracking-tight text-[#25284a]">Published on Kyle Solutions ({count})</h2>
        <p className="text-[12.5px] text-[#5d6488]">Tap any post to open its full multi-scale engagement dashboard</p>
      </div>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {posts.map((p) => (
          <div
            key={p.id}
            className="overflow-hidden rounded-[24px] border border-[#e6ebf8] bg-white/70 shadow-[0_30px_60px_-36px_rgba(90,100,180,.35)] backdrop-blur-xl"
          >
            <div className="relative aspect-[4/3] w-full bg-[#eef2fb]">
              <Image src={p.image} alt="" fittingType="fill" className="h-full w-full" />
            </div>
            <div className="p-4">
              <div className="flex items-center justify-between">
                <span className="ar-act" style={{ padding: "4px 10px", fontSize: 11 }}>
                  <span className="ar-dot" />Published
                </span>
                <span className="text-[11px] text-[#8088ad]">{p.date}</span>
              </div>
              <p className="mt-2.5 line-clamp-3 text-[13px] leading-snug text-[#4a5080]">{p.caption}</p>
              <div className="mt-3 flex items-center justify-between">
                <span className="inline-flex items-center gap-1 text-[12px] font-medium text-[#8088ad]">
                  <Heart className="h-3.5 w-3.5" /> {p.likes} Likes
                </span>
                <span className="inline-flex items-center gap-1 text-[12px] font-bold text-[#16806a]">
                  Tap to inspect <ArrowUpRight className="h-3 w-3" />
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}