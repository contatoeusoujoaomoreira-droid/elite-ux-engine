import Navbar from "@/components/landing/Navbar";
import HeroSection from "@/components/landing/HeroSection";
import SocialProof from "@/components/landing/SocialProof";
import ForWhoSection from "@/components/landing/ForWhoSection";
import GallerySection from "@/components/landing/GallerySection";
import DifferentialsSection from "@/components/landing/DifferentialsSection";
import GamifiedSection from "@/components/landing/GamifiedSection";
import WhyChooseSection from "@/components/landing/WhyChooseSection";
import ObjectionsSection from "@/components/landing/ObjectionsSection";
import CalculatorSection from "@/components/landing/CalculatorSection";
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
  { q: "Preciso assinar contrato longo?", a: "Não! Você pode usar por hora, diária ou mensal — sem fidelidade, sem burocracia. Ideal para quem está de passagem ou começando agora." },
  { q: "A sala é privativa?", a: "Por enquanto só temos as estações de trabalho compartilhadas e a sala de reunião. É um ambiente onde profissionais dividem o espaço com tranquilidade e respeito." },
  { q: "Como funciona o café e água?", a: "Café e água filtrada disponíveis sem custo adicional, durante todo o seu tempo de uso." },
  { q: "Vocês são um coworking tradicional?", a: "Estamos começando! Hoje operamos um espaço enxuto, com estações compartilhadas e sala de reunião — perfeito pra quem precisa de algumas horas de produtividade em um lugar bem localizado em Moema." },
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
        description="Estações de trabalho por hora e sala de reunião em Moema, São Paulo. Sem fidelidade, café e wi-fi inclusos. Av. Moema, 265."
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
      <CalculatorSection />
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
