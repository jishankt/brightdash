import {
  CheckCircle2,
  Clock,
  Eye,
  ThumbsUp,
  Image as ImageIcon,
  ShieldCheck,
  Users,
  UserPlus,
  FileText,
  Heart,
} from "lucide-react";
import { platformMetrics, analyticsMetrics } from "@/lib/platformData";

const AGG = [
  { Icon: CheckCircle2, bg: "#d6f6e8", fg: "#16a07a", up: "+12% ↗" },
  { Icon: Clock, bg: "#fdeccb", fg: "#c98a14", up: "+8% ↗" },
  { Icon: Eye, bg: "#d4e8fc", fg: "#2f7fd0", up: "+21% ↗" },
  { Icon: ThumbsUp, bg: "#e4dcfa", fg: "#7a5ad8", up: "+17% ↗" },
  { Icon: ImageIcon, bg: "#fbdcea", fg: "#d0508a", up: "+5% ↗" },
  { Icon: ShieldCheck, bg: "#d6f6e8", fg: "#16a07a", up: "+3% ↗" },
];

const PLAT = {
  Followers: { Icon: Users, bg: "#d4e8fc", fg: "#2f7fd0" },
  Following: { Icon: UserPlus, bg: "#e4dcfa", fg: "#7a5ad8" },
  "Total Posts": { Icon: FileText, bg: "#d6f6e8", fg: "#16a07a" },
  "Total Pins": { Icon: FileText, bg: "#d6f6e8", fg: "#16a07a" },
  "Total Videos": { Icon: FileText, bg: "#d6f6e8", fg: "#16a07a" },
  "Avg Engagement": { Icon: Heart, bg: "#fbdcea", fg: "#d0508a" },
  Impressions: { Icon: Eye, bg: "#d4e8fc", fg: "#2f7fd0" },
  Views: { Icon: Eye, bg: "#d4e8fc", fg: "#2f7fd0" },
  Rating: { Icon: Heart, bg: "#fbdcea", fg: "#d0508a" },
  Reviews: { Icon: ThumbsUp, bg: "#e4dcfa", fg: "#7a5ad8" },
  "Page Likes": { Icon: ThumbsUp, bg: "#e4dcfa", fg: "#7a5ad8" },
  Subscribers: { Icon: Users, bg: "#d4e8fc", fg: "#2f7fd0" },
};

export default function PlatformMetrics({ platform }) {
  const isAll = platform === "all";
  const metrics = isAll ? analyticsMetrics : platformMetrics[platform] ?? platformMetrics.instagram;
  const cols = isAll ? "lg:grid-cols-3" : "lg:grid-cols-4";

  return (
    <div className={`ar-rise ar-d4 grid gap-6 sm:grid-cols-2 ${cols}`}>
      {metrics.map((m, i) => {
        const meta = isAll ? AGG[i] : PLAT[m.label] ?? AGG[0];
        const Icon = meta.Icon;
        return (
          <div key={m.label} className="ar-card flex min-h-[150px] flex-col gap-3.5">
            <div className="flex items-start justify-between">
              <div>
                <div className="ar-lbl">{m.label}</div>
                <div className="ar-val mt-3 font-heading text-[#25284a]">{m.value}</div>
              </div>
              <span className="ar-ic" style={{ background: meta.bg, color: meta.fg }}>
                <Icon className="h-[22px] w-[22px]" strokeWidth={2.2} />
              </span>
            </div>
            <div className="ar-up">{isAll ? meta.up : m.note}</div>
          </div>
        );
      })}
    </div>
  );
}