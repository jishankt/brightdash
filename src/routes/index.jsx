import { createFileRoute } from "@tanstack/react-router";
import SiteChrome from "@/components/site/SiteChrome";
import LandingHero from "@/components/site/LandingHero";
import FeatureGrid from "@/components/site/FeatureGrid";
import StatsShowcase from "@/components/site/StatsShowcase";
import Testimonials from "@/components/site/Testimonials";
import BlogInsights from "@/components/site/BlogInsights";
import NewsletterCTA from "@/components/site/NewsletterCTA";
import SelfHosted from "@/components/site/SelfHosted";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "octopus reach — Write once. Show up everywhere." },
      { name: "description", content: "Write once. Publish to LinkedIn, Instagram, Facebook, YouTube and Pinterest on autopilot. Self-hosted, private, API-native." },
    ],
  }),
  component: LandingPage,
});

function LandingPage() {
  return (
    <SiteChrome>
      <LandingHero />
      <FeatureGrid />
      <StatsShowcase />
      <Testimonials />
      <BlogInsights />
      <NewsletterCTA />
      <SelfHosted />
    </SiteChrome>
  );
}