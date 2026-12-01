import { createFileRoute } from "@tanstack/react-router";
import SiteChrome from "@/components/site/SiteChrome";
import LandingHero from "@/components/site/LandingHero";
import FeatureGrid from "@/components/site/FeatureGrid";
import SelfHosted from "@/components/site/SelfHosted";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "octopus reach — A little less busy. A lot more social." },
      { name: "description", content: "Write once. Publish to LinkedIn, Instagram, Facebook, YouTube and Pinterest on autopilot." },
    ],
  }),
  component: LandingPage,
});

function LandingPage() {
  return (
    <SiteChrome>
      <LandingHero />
      <FeatureGrid />
      <SelfHosted />
    </SiteChrome>
  );
}