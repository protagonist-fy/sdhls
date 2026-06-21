import { LandingHeader } from "@/components/marketing/landing-header";
import { LandingHero } from "@/components/marketing/landing-hero";
import { LandingStatusStrip } from "@/components/marketing/landing-status-strip";
import { LandingFeatures } from "@/components/marketing/landing-features";
import { LandingHowItWorks } from "@/components/marketing/landing-how-it-works";
import { LandingFooter } from "@/components/marketing/landing-footer";

export default function Home() {
  return (
    <div className="min-h-dvh bg-bg">
      <LandingHeader />
      <LandingHero />
      <LandingStatusStrip />
      <LandingFeatures />
      <LandingHowItWorks />
      <LandingFooter />
    </div>
  );
}
