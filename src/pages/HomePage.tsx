import HeroSection from "@/components/home/HeroSection";
import ClubValues from "@/components/home/ClubValues";
import ClubOverview from "@/components/about/ClubOverview";
import HistoryTimeline from "@/components/about/HistoryTimeline";
import StadiumInfo from "@/components/about/StadiumInfo";
import SEO from "@/components/seo/SEO";
import { seoProps } from "@/lib/seo-routes";

export default function HomePage() {
  return (
    <>
      <SEO {...seoProps('/')} />
      <HeroSection />
      <ClubOverview />
      <ClubValues />
      <HistoryTimeline />
      <StadiumInfo />
    </>
  );
}
