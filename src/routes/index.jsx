import { createFileRoute } from "@tanstack/react-router";
import SiteChrome from "@/components/site/SiteChrome";
import ModernHero from "@/components/site/ModernHero";
import TrustedBrands from "@/components/site/TrustedBrands";
import FeatureTrack from "@/components/site/FeatureTrack";
import FeatureWorkflow from "@/components/site/FeatureWorkflow";
import WhyChoose from "@/components/site/WhyChoose";
import FinalCTA from "@/components/site/FinalCTA";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "octopus reach — Write once. Show up everywhere." },
      {
        name: "description",
        content:
          "Plan content, collaborate seamlessly, and publish across every channel in one calm, private workspace built for modern teams.",
      },
    ],
  }),
  component: LandingPage,
});

function LandingPage() {
  return (
    <SiteChrome>
      <ModernHero />
      <TrustedBrands />
      <FeatureTrack />
      <FeatureWorkflow />
      <WhyChoose />
      <FinalCTA />
    </SiteChrome>
  );
}