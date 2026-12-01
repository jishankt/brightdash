import LinkedInCard from "./LinkedInCard";
import PinterestCard from "./PinterestCard";
import InstagramCard from "./InstagramCard";
import AccessibilityCard from "./AccessibilityCard";
import YouTubeCard from "./YouTubeCard";
import GoogleBusinessCard from "./GoogleBusinessCard";
import FacebookCard from "./FacebookCard";

export default function PlatformSettings({ aspect, setAspect }) {
  return (
    <div className="space-y-4 sm:space-y-5">
      <LinkedInCard aspect={aspect} setAspect={setAspect} />
      <PinterestCard />
      <InstagramCard />
      <AccessibilityCard />
      <YouTubeCard />
      <GoogleBusinessCard />
      <FacebookCard />
    </div>
  );
}