import { CardShell, SelectField } from "./PlatformParts";

export default function GoogleBusinessCard() {
  return (
    <CardShell title="Google Business Profile Settings" api="Google Maps & Search" tint="#1A73E8">
      <SelectField
        label="Update Topic Type"
        value="What's New (Standard Update)"
        options={["What's New (Standard Update)", "Event", "Offer"]}
      />
      <SelectField
        label="Call-To-Action Button"
        value="Call Now (Direct to 073067 43274)"
        options={["Call Now (Direct to 073067 43274)", "Book Now", "Order Online", "Learn More"]}
      />
      <div className="rounded-xl bg-brand-mint/70 px-4 py-3 text-[12px] font-medium text-brand-lagoon">
        Call Now active: customers clicking this post on Google Search & Maps will dial your verified business
        phone. No URL required.
      </div>
    </CardShell>
  );
}