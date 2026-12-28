import Navbar from "@/components/landing/Navbar";
import HeroSection from "@/components/landing/HeroSection";
import SocialProof from "@/components/landing/SocialProof";
import ForWhoSection from "@/components/landing/ForWhoSection";
import GallerySection from "@/components/landing/GallerySection";
import DifferentialsSection from "@/components/landing/DifferentialsSection";
import GamifiedSection from "@/components/landing/GamifiedSection";
import WhyChooseSection from "@/components/landing/WhyChooseSection";
import ObjectionsSection from "@/components/landing/ObjectionsSection";
import PlansSection from "@/components/landing/PlansSection";
import FAQSection from "@/components/landing/FAQSection";
import FooterSection from "@/components/landing/FooterSection";
import { useTracker, trackPlanClick } from "@/hooks/useTracker";
import { useScriptInjector } from "@/hooks/useScriptInjector";
import { useEventForwarder } from "@/hooks/useEventForwarder";
import { useEffect } from "react";
import { captureAttribution } from "@/lib/attribution";
import Seo from "@/components/Seo";
import { SITE_DESCRIPTION, SITE_TITLE } from "@/lib/siteData";

const Index = () => {
  useEventForwarder();
  useScriptInjector();
  useTracker();
  useEffect(() => { captureAttribution(); }, []);

  const handlePlanClick = (planName: string) => {
    trackPlanClick(planName);
  };

  return (
    <main className="bg-background min-h-screen overflow-x-hidden">
      <Seo
        title={SITE_TITLE}
        description={SITE_DESCRIPTION}
        path="/"
      />
      <Navbar />

      <div id="inicio">
        <HeroSection />
      </div>
      <SocialProof />
      <ForWhoSection />
      <GamifiedSection />
      <WhyChooseSection />
      <GallerySection />
      <DifferentialsSection />
      <ObjectionsSection />
      <PlansSection onPlanClick={handlePlanClick} />
      <FAQSection />
      <div id="contato">
        <FooterSection />
      </div>
    </main>
  );
};

export default Index;
