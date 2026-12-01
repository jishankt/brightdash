import { CardShell, Field, SelectField } from "./PlatformParts";

export default function YouTubeCard() {
  return (
    <CardShell title="YouTube Video & Shorts Settings" api="YouTube Data API v3" tint="#FF0033">
      <Field
        label="Video Title"
        placeholder="e.g. Octopus ERP & Automation Overview (defaults to first line of post)"
      />
      <div className="grid gap-4 sm:grid-cols-2">
        <SelectField
          label="Privacy Visibility"
          value="Public (Anyone can watch)"
          options={["Public (Anyone can watch)", "Unlisted", "Private"]}
        />
        <SelectField
          label="Video Category"
          value="Science & Technology"
          options={["Science & Technology", "Education", "Howto & Style", "Comedy"]}
        />
      </div>
      <div className="flex flex-wrap gap-4">
        <label className="inline-flex items-center gap-2 text-[12.5px] font-semibold text-brand-ink/80">
          <input type="checkbox" className="h-4 w-4 accent-brand-tangerine" /> Target as YouTube Short (#Shorts)
        </label>
        <label className="inline-flex items-center gap-2 text-[12.5px] font-semibold text-brand-ink/80">
          <input type="checkbox" className="h-4 w-4 accent-brand-tangerine" /> Made for Kids (COPPA)
        </label>
      </div>
      <Field label="Tags (comma separated)" placeholder="e.g. ERP, Automation, SaaS, Tech, Business" />
      <Field
        label="Custom Video Thumbnail URL (optional)"
        placeholder="https://… or upload in images section"
      />
    </CardShell>
  );
}