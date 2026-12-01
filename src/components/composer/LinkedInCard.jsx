import { cn } from "@/lib/utils";
import { CardShell, Field } from "./PlatformParts";
import { aspectRatios } from "@/lib/composerData";

export default function LinkedInCard({ aspect, setAspect }) {
  return (
    <CardShell title="LinkedIn Image Crop & Aspect Ratio" api="LinkedIn API" tint="#0A66C2">
      <div className="flex flex-wrap gap-2">
        {aspectRatios.map((r) => (
          <button
            key={r}
            onClick={() => setAspect(r)}
            className={cn(
              "rounded-xl border px-3 py-2 text-[12px] font-semibold transition-all",
              aspect === r
                ? "border-brand-tangerine bg-brand-mint text-brand-tangerine"
                : "border-border bg-white text-brand-ink/70 hover:bg-muted"
            )}
          >
            {r}
          </button>
        ))}
      </div>
      <Field label="# LinkedIn Hashtags / Topics" placeholder="e.g. #automation #saas #smallbusiness" />
      <Field label="Co-Author / Collaborator Tag" placeholder="@company or @colleague" />
    </CardShell>
  );
}