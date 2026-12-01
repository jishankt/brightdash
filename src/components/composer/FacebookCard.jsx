import { CardShell, Field } from "./PlatformParts";

export default function FacebookCard() {
  return (
    <CardShell title="Facebook Page Heading, Copy & Collaboration" api="Facebook Page" tint="#1877F2">
      <Field
        label="Facebook Heading / Title (Optional)"
        placeholder="e.g. ⚡ Why Fast Replies Turn Leads Into Revenue"
        hint="Appears as the prominent headline on Facebook feed posts and sets the Title for Facebook videos."
      />
      <Field
        label="Facebook Description / Body (Optional)"
        placeholder="Custom Facebook copy (leave blank to use the master post text)…"
      />
    </CardShell>
  );
}