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

const faqs = [
  { q: "Preciso assinar contrato longo?", a: "Não! Você pode usar por hora ou diária — sem fidelidade, sem burocracia. Consulte os valores da diária pelo WhatsApp." },
  { q: "Vocês têm sala privativa?", a: "Sim! Além das estações compartilhadas e da sala de reunião, agora temos sala privativa. Consulte valores e disponibilidade pelo WhatsApp." },
  { q: "Como funciona o café e a água?", a: "A água filtrada é grátis. O café inclui até 3 cápsulas grátis; não é à vontade." },
  { q: "Vocês são um coworking tradicional?", a: "Somos um coworking enxuto em Moema para profissionais e pequenas equipes de até 5 pessoas, com estações compartilhadas, sala de reunião e sala privativa. Trabalhamos com hora e diária." },
];

const localBusinessJsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "Ellite Coworking",
  url: "https://ellitecoworking.com.br/",
  telephone: "+5511942031169",
  email: "ellitecoworking@gmail.com",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Av. Moema, 265",
    addressLocality: "São Paulo",
    addressRegion: "SP",
    postalCode: "04077-020",
    addressCountry: "BR",
  },
  priceRange: "R$40 - R$70",
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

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
        title="Coworking em Moema São Paulo | Ellite Coworking"
        description="Coworking enxuto em Moema para pequenas equipes de até 5 pessoas. Estações, sala de reunião e sala privativa. Hora ou diária. Av. Moema, 265."
        path="/"
        jsonLd={[localBusinessJsonLd, faqJsonLd]}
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
