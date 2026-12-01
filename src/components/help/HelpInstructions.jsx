import { Lightbulb, Check } from "lucide-react";

function Module({ badge, tag, title, intro, caps, steps }) {
  return (
    <article className="surface p-6">
      <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-brand-violet">{tag}</span>
      <div className="mt-2 flex items-center gap-2">
        <span className="rounded-full bg-brand-mint px-2.5 py-1 text-[11px] font-semibold text-brand-green">{badge}</span>
      </div>
      <h2 className="mt-4 font-display text-[24px] font-extrabold tracking-tight text-brand-ink">{title}</h2>
      <p className="mt-3 max-w-2xl text-[14px] leading-relaxed text-muted-foreground">{intro}</p>
      <div className="mt-4 flex flex-wrap gap-2">
        {caps.map((c) => (
          <span key={c} className="inline-flex items-center gap-1.5 rounded-full border border-border bg-brand-cream/60 px-3 py-1.5 text-[12px] font-medium text-brand-ink/75">
            <Check className="h-3.5 w-3.5 text-brand-green" /> {c}
          </span>
        ))}
      </div>

      <p className="mt-8 text-[12px] font-bold uppercase tracking-wide text-brand-ink">Step-by-step instructions:</p>
      <ol className="mt-4 space-y-5">
        {steps.map((s, i) => (
          <li key={s.t} className="flex gap-4">
            <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-brand-violet text-[13px] font-bold text-white">{i + 1}</span>
            <div>
              <p className="text-[15px] font-bold text-brand-ink">{s.t}</p>
              <p className="mt-0.5 text-[14px] leading-relaxed text-muted-foreground"><span className="font-semibold text-brand-ink/80">Action:</span> {s.a}</p>
              <p className="mt-1 text-[14px] leading-relaxed text-brand-ink/70">{s.d}</p>
              {s.note && (
                <div className="mt-2 flex items-start gap-2 rounded-xl bg-brand-violetSoft/70 p-3 text-[12.5px] text-brand-ink/75">
                  <Lightbulb className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-violet" /> {s.note}
                </div>
              )}
            </div>
          </li>
        ))}
      </ol>
    </article>
  );
}

export default function HelpInstructions() {
  return (
    <div className="space-y-5">
      <Module
        tag="Studio Composer"
        badge="Core Workflow"
        title="How to Create, Preview & Publish Posts"
        intro="The Studio Composer is your content creation studio. Draft social updates, attach photos or videos, preview how they look natively on each social network, and publish or schedule them simultaneously."
        caps={[
          "Multi-network publishing to LinkedIn, Facebook, Instagram, YouTube, and Google Business",
          "Authentic native preview cards for LinkedIn, Facebook, and Instagram",
          "Support for single images, multi-image carousels, and video formats",
          "Instant publishing or flexible calendar scheduling",
        ]}
        steps={[
          { t: "Select Destination Channels", a: "Click the platform icons at the top of the composer.", d: "Choose where your post should go: LinkedIn, Facebook, Instagram, YouTube, Pinterest, or Google Business Profile. You can select one, several, or all networks simultaneously.", note: "Active platforms light up in their brand colors. Your post will be customized and delivered to each selected channel." },
          { t: "Write your message", a: "Type your update in the main text area.", d: "Hashtags and mentions are preserved per network." },
          { t: "Attach media", a: "Add a single image, a carousel, or a video from your library." },
          { t: "Preview each channel", a: "Switch the preview tabs to see the native rendering." },
          { t: "Publish or schedule", a: "Publish immediately, or pick a calendar slot." },
        ]}
      />
      <Module
        tag="Post Management"
        badge="Inspector"
        title="How to Manage Posts & Inspect Deep-Dive Analytics"
        intro="The Post Management hub gives you complete oversight of all published updates. View your entire content history in a visual grid, track live engagement, and open the detailed Post Inspector modal."
        caps={[
          "Visual card grid displaying all historical updates with status tags",
          "Real-time like, comment, share, and engagement rate counters",
          "One-click Post Inspector with platform-specific comment trees and hourly stats",
          "Quick actions to edit, recycle evergreen content, or delete posts",
        ]}
        steps={[
          { t: "Browse & Filter Your Posts", a: "Use the search bar and platform filters at the top of the grid.", d: "Quickly find any post by typing keywords, or filter by specific networks (e.g. view only Instagram reels or only Facebook updates)." },
          { t: "Inspect Real-Time Metrics on Cards", a: "Look at the summary footer on each post card.", d: "Each card displays exact live metrics: heart for Likes, speech bubble for Comments, share arrow for Shares, and a percentage badge for Engagement Rate." },
          { t: "Open the Detailed Post Inspector", a: "Click on any post card or click 'Tap to inspect'.", d: "This opens the comprehensive Post Detail modal. On the left, see the authentic platform mockup. On the right, explore multi-scale engagement charts and the complete discussion tree.", note: "Switch between platform tabs inside the modal to isolate Facebook statistics from Instagram statistics." },
          { t: "Analyze Time Horizons", a: "Click the time horizon tabs in the analytics section.", d: "Select 'Hourly (24h)' to see peak activity hours, 'Daily (30D)' for the 30-day curve, or 'Lifetime' for total accumulated reach." },
        ]}
      />
    </div>
  );
}