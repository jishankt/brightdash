import { Check } from "lucide-react";
import { workspace } from "@/lib/dashboardData";

const RATIOS = [
  { key: "original", name: "Original", size: "Auto / uncropped", active: true },
  { key: "square", name: "1:1 Square", size: "1080 × 1080" },
  { key: "portrait", name: "4:5 Portrait", size: "1080 × 1350 (Mobile)" },
  { key: "landscape", name: "16:9 Landscape", size: "1200 × 675 (Banner)" },
];

function Card({ icon, title, sub, badge, children }) {
  return (
    <section className="surface p-5">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-brand-lilac text-brand-violet">{icon}</span>
          <div>
            <p className="text-[13.5px] font-bold text-brand-ink">{title}</p>
            <p className="text-[11.5px] text-muted-foreground">{sub}</p>
          </div>
        </div>
        {badge ? <span className="rounded-full bg-muted px-2.5 py-1 text-[10.5px] font-semibold text-brand-ink/60">{badge}</span> : null}
      </div>
      {children}
    </section>
  );
}

function Field({ label, children, hint }) {
  return (
    <div>
      <label className="field-label mb-1.5 block">{label}</label>
      {children}
      {hint ? <p className="mt-1 text-[11px] text-muted-foreground">{hint}</p> : null}
    </div>
  );
}

export default function PlatformSettings() {
  return (
    <div className="space-y-4">
      <Card title="YouTube video & shorts settings" sub="Configure title, tags, visibility & thumbnail" badge="YouTube Data API v3">
        <div className="grid gap-3 sm:grid-cols-2">
          <Field label="Video title">
            <input className="field" placeholder="e.g. Octopus ERP & Automation Overview (defaults to first line of post)" maxLength={100} />
          </Field>
          <Field label="Privacy visibility">
            <select className="field"><option>Public (anyone can watch)</option><option>Unlisted</option><option>Private</option></select>
          </Field>
          <Field label="Video category">
            <select className="field"><option>Science & Technology</option><option>Education</option><option>How-to & Style</option><option>Business</option></select>
          </Field>
          <Field label="Tags (comma separated)">
            <input className="field" placeholder="e.g. ERP, Automation, SaaS, Tech, Business" />
          </Field>
          <Field label="Custom thumbnail URL (optional)" hint="Or upload in the images section above.">
            <input className="field" placeholder="https://..." />
          </Field>
        </div>
        <div className="mt-3 flex flex-wrap gap-4">
          <label className="flex items-center gap-2 text-[12.5px] font-medium text-brand-ink/70">
            <input type="checkbox" className="h-4 w-4 rounded border-border accent-brand-violet" /> Target as YouTube Short (#Shorts)
          </label>
          <label className="flex items-center gap-2 text-[12.5px] font-medium text-brand-ink/70">
            <input type="checkbox" className="h-4 w-4 rounded border-border accent-brand-violet" /> Made for Kids (COPPA)
          </label>
        </div>
      </Card>

      <Card title="Google Business profile settings" sub="Publish local What's New updates, events & call-to-actions" badge="Google Maps & Search">
        <div className="grid gap-3 sm:grid-cols-2">
          <Field label="Update topic type">
            <select className="field"><option>What's New (Standard Update)</option><option>Offer</option><option>Event</option></select>
          </Field>
          <Field label="Call-to-action button">
            <select className="field"><option>📞 Call Now (Direct to {workspace.phone})</option><option>Book</option><option>Order Online</option></select>
          </Field>
        </div>
        <div className="mt-3 flex items-start gap-2 rounded-xl bg-brand-mint/70 p-3 text-[12px] font-medium text-brand-green">
          <span>📞</span>
          <span>
            Call Now active: Customers clicking this post on Google Search & Maps will dial your verified business phone ({workspace.phone}). No URL required.
          </span>
        </div>
      </Card>

      <Card title="Facebook page heading, copy & collaboration" sub="Add a bold headline, custom description and hashtags" badge="Facebook Page">
        <Field label="Facebook heading / title (optional)" hint="Appears as the prominent headline on Facebook feed posts.">
          <input className="field" placeholder="e.g. ⚡ Why Fast Replies Turn Leads Into Revenue" />
        </Field>
        <div className="mt-3">
          <Field label="Facebook description / body (optional)">
            <textarea className="field min-h-[90px] resize-y" placeholder="Custom Facebook copy (leave blank to automatically use the master post text)..." />
          </Field>
        </div>
      </Card>

      <Card title="LinkedIn image crop & aspect ratio" sub="Choose how images render in the feed">
        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
          {RATIOS.map((r) => (
            <div
              key={r.key}
              className={`rounded-xl border p-3 ${r.active ? "border-brand-violet bg-brand-violetSoft" : "border-border bg-white"}`}
            >
              <div className="flex items-center justify-between">
                <p className="text-[12.5px] font-bold text-brand-ink">{r.name}</p>
                {r.active ? <Check className="h-3.5 w-3.5 text-brand-violet" /> : null}
              </div>
              <p className="mt-1 text-[11px] text-muted-foreground">{r.size}</p>
            </div>
          ))}
        </div>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <Field label="LinkedIn hashtags / topics">
            <input className="field" placeholder="e.g. #Automation, #B2B" />
          </Field>
          <Field label="Co-author / collaborator tag">
            <input className="field" placeholder="e.g. @kyle_enterprise" />
          </Field>
        </div>
      </Card>

      <Card title="Pinterest pin customization & destination link" sub="Title, destination, tags and board" badge="Pinterest v5 API">
        <div className="grid gap-3 sm:grid-cols-2">
          <Field label="Pin title (optional)">
            <input className="field" placeholder="e.g. 10x Business Efficiency with DailyPost Automation" />
          </Field>
          <Field label="Destination link / target URL">
            <input className="field" defaultValue={workspace.website} />
          </Field>
          <Field label="Pinterest search tags & keywords">
            <input className="field" placeholder="e.g. Business Automation, SaaS Tools..." />
          </Field>
          <Field label="Target Pinterest board">
            <select className="field"><option>Social Media Posts (199 Pins · Active board)</option><option>Create new board</option></select>
          </Field>
        </div>
      </Card>

      <Card title="Instagram collaboration & tagging" sub="Invite collaborators and add hashtags" badge="Instagram Graph API">
        <div className="grid gap-3 sm:grid-cols-2">
          <Field label="Invite collaborator / co-author">
            <input className="field" placeholder="@partner_brand or @colleague" />
          </Field>
          <Field label="Instagram hashtags">
            <input className="field" placeholder="#marketing #saas #growth..." />
          </Field>
        </div>
      </Card>
    </div>
  );
}