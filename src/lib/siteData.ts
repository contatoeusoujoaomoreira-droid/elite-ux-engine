// Fonte única dos dados públicos do Ellite Coworking usados na página e nos dados estruturados (SEO/AEO/GEO).
// Não importe nada aqui: este arquivo também é lido pelo vite.config.ts.

export const SITE_URL = "https://ellitecoworking.com.br";
export const WHATSAPP_NUMBER = "5511942031169";
export const WHATSAPP_DISPLAY = "(11) 94203-1169";
export const ADDRESS_FULL = "Av. Moema, 265 - Indianópolis, São Paulo - SP, 04077-020";
export const SOCIAL_IMAGE =
  "https://storage.googleapis.com/gpt-engineer-file-uploads/Pr5mRcMKZMex5Toylu8SzTDoqV73/social-images/social-1774887364303-logo_cw.webp";

export const SITE_TITLE = "Coworking em Moema São Paulo | Ellite Coworking";
export const SITE_DESCRIPTION =
  "Coworking enxuto em Moema para pequenas equipes de até 5 pessoas. Estações, sala de reunião e sala privativa. Hora ou diária. Av. Moema, 265.";

export const faqs = [
  {
    q: "Preciso assinar contrato longo?",
    a: "Não! Você pode usar por hora ou diária — sem fidelidade, sem burocracia. Consulte os valores da diária pelo WhatsApp.",
  },
  {
    q: "Vocês têm sala privativa?",
    a: "Sim! Além das estações compartilhadas e da sala de reunião, temos sala privativa para até 4 pessoas. Consulte valores e disponibilidade pelo WhatsApp.",
  },
  {
    q: "Como funciona o café e a água?",
    a: "A água filtrada é grátis em todos os ambientes. Na sala de reunião o café é à vontade. Na estação por hora e na sala privativa, o café inclui até 3 cápsulas grátis.",
  },
  {
    q: "Vocês são um coworking tradicional?",
    a: "Somos um coworking enxuto em Moema para profissionais e pequenas equipes de até 5 pessoas, com estações compartilhadas, sala de reunião e sala privativa para até 4 pessoas. Trabalhamos com hora e diária.",
  },
];

const hourlyOffer = (name: string, description: string, price: number) => ({
  "@type": "Offer",
  name,
  description,
  priceCurrency: "BRL",
  price,
  priceSpecification: {
    "@type": "UnitPriceSpecification",
    price,
    priceCurrency: "BRL",
    unitText: "hora por pessoa",
  },
  availability: "https://schema.org/InStock",
  url: `${SITE_URL}/#planos`,
});

export const buildJsonLd = (): Record<string, unknown>[] => [
  {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${SITE_URL}/#coworking`,
    additionalType: "https://schema.org/CoworkingSpace",
    name: "Ellite Coworking",
    alternateName: "Ellite Coworking Moema",
    description:
      "Coworking enxuto em Moema, São Paulo, para profissionais e pequenas equipes de até 5 pessoas. Estações de trabalho compartilhadas, sala de reunião e sala privativa para até 4 pessoas, com uso por hora ou diária, sem fidelidade.",
    url: `${SITE_URL}/`,
    image: SOCIAL_IMAGE,
    logo: SOCIAL_IMAGE,
    telephone: `+${WHATSAPP_NUMBER}`,
    email: "ellitecoworking@gmail.com",
    priceRange: "R$40 - R$70 por hora",
    currenciesAccepted: "BRL",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Av. Moema, 265",
      addressLocality: "São Paulo",
      addressRegion: "SP",
      postalCode: "04077-020",
      addressCountry: "BR",
    },
    areaServed: [
      { "@type": "Place", name: "Moema, São Paulo" },
      { "@type": "Place", name: "Indianópolis, São Paulo" },
      { "@type": "City", name: "São Paulo" },
    ],
    hasMap: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(ADDRESS_FULL)}`,
    contactPoint: {
      "@type": "ContactPoint",
      telephone: `+${WHATSAPP_NUMBER}`,
      contactType: "customer service",
      availableLanguage: "Portuguese",
      url: `https://wa.me/${WHATSAPP_NUMBER}`,
    },
    amenityFeature: [
      { "@type": "LocationFeatureSpecification", name: "Wi-Fi de alta velocidade", value: true },
      { "@type": "LocationFeatureSpecification", name: "Água filtrada grátis", value: true },
      { "@type": "LocationFeatureSpecification", name: "Café à vontade na sala de reunião", value: true },
      { "@type": "LocationFeatureSpecification", name: "Até 3 cápsulas de café grátis na estação por hora e na sala privativa", value: true },
      { "@type": "LocationFeatureSpecification", name: "Sala de reunião", value: true },
      { "@type": "LocationFeatureSpecification", name: "Sala privativa para até 4 pessoas", value: true },
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Planos do Ellite Coworking",
      itemListElement: [
        hourlyOffer(
          "Estação por Hora",
          "Estação de trabalho compartilhada, com Wi-Fi, água filtrada grátis e até 3 cápsulas de café grátis. Sem fidelidade.",
          40,
        ),
        hourlyOffer(
          "Sala de Reunião",
          "Sala de reunião para atendimentos, com Wi-Fi, água filtrada grátis e café à vontade. Plano mais escolhido.",
          70,
        ),
        {
          "@type": "Offer",
          name: "Sala Privativa",
          description:
            "Sala privativa para até 4 pessoas, por hora ou diária, com água filtrada grátis e até 3 cápsulas de café grátis. Valores sob consulta pelo WhatsApp.",
          url: `${SITE_URL}/#planos`,
        },
      ],
    },
  },
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    name: "Ellite Coworking",
    url: `${SITE_URL}/`,
    inLanguage: "pt-BR",
    publisher: { "@id": `${SITE_URL}/#coworking` },
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${SITE_URL}/#faq`,
    inLanguage: "pt-BR",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  },
];
