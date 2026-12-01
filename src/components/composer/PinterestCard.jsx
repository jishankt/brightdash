import { CardShell, Field, SelectField } from "./PlatformParts";

export default function PinterestCard() {
  return (
    <CardShell title="Pinterest Pin Customization & Destination Link" api="Pinterest v5 API" tint="#E60023">
      <Field label="Pin Title (Optional)" placeholder="e.g. 5 automations every small business needs" />
      <Field label="Destination Link / Target URL" placeholder="https://kylesolutions.com" />
      <Field label="# Pinterest Search Tags & Keywords" placeholder="e.g. automation, small business, saas" />
      <SelectField
        label="Target Pinterest Board"
        value="Social Media Posts"
        options={["Social Media Posts", "Automation Tips", "Business Growth"]}
      />
    </CardShell>
  );
}