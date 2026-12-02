import {
  ArrowUpRight,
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

const GREEN = "#10b981";

const AGG_ICONS = [CheckCircle2, Clock, Eye, ThumbsUp, ImageIcon, ShieldCheck];
const PLAT_ICONS = { Followers: Users, Following: UserPlus, "Total Posts": FileText, "Total Pins": FileText, "Total Videos": FileText, "Avg Engagement": Heart, Impressions: Eye, Views: Eye, Rating: Heart, Reviews: ThumbsUp, "Page Likes": ThumbsUp, Subscribers: Users };

export default function PlatformMetrics({ platform }) {
  const isAll = platform === "all";
  const metrics = isAll ? analyticsMetrics : platformMetrics[platform] ?? platformMetrics.instagram;

  return (
    <div className={isAll ? "grid gap-4 sm:grid-cols-2 lg:grid-cols-3" : "grid gap-4 sm:grid-cols-2 lg:grid-cols-4"}>
      {metrics.map((m, i) => {
        const Icon = isAll ? AGG_ICONS[i] : PLAT_ICONS[m.label] ?? Eye;
        return (
          <div key={m.label} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wide text-slate-400">{m.label}</p>
                <p className="mt-2 font-heading text-[26px] font-extrabold leading-none text-slate-900">{m.value}</p>
              </div>
              <span
                className="grid h-9 w-9 place-items-center rounded-xl"
                style={{ background: "rgba(16,185,129,0.10)", color: GREEN }}
              >
                <Icon className="h-[18px] w-[18px]" />
              </span>
            </div>
            <p className="mt-3 inline-flex items-center gap-1 text-[11.5px] font-medium" style={{ color: GREEN }}>
              {m.note} <ArrowUpRight className="h-3 w-3" />
            </p>
          </div>
        );
      })}
    </div>
  );
}