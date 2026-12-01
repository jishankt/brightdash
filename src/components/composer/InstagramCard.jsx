import { CardShell, Field } from "./PlatformParts";

export default function InstagramCard() {
  return (
    <CardShell title="Instagram Collaboration & Tagging" api="Instagram Graph API" tint="#E1306C">
      <Field label="Invite Collaborator / Co-Author" placeholder="@partner_handle" />
      <Field label="# Instagram Hashtags" placeholder="#automation #smallbiz #founderlife" />
    </CardShell>
  );
}