import { motion } from "framer-motion";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const faqs = [
  { q: "Preciso assinar contrato longo?", a: "Não! Você pode usar por hora ou diária — sem fidelidade, sem burocracia. Consulte os valores da diária pelo WhatsApp." },
  { q: "Vocês têm sala privativa?", a: "Sim! Além das estações compartilhadas e da sala de reunião, agora temos sala privativa. Consulte valores e disponibilidade pelo WhatsApp." },
  { q: "Como funciona o café e a água?", a: "A água filtrada é grátis. O café inclui até 3 cápsulas grátis; não é à vontade." },
  { q: "Vocês são um coworking tradicional?", a: "Somos um coworking enxuto em Moema para profissionais e pequenas equipes de até 5 pessoas, com estações compartilhadas, sala de reunião e sala privativa. Trabalhamos com hora e diária." },
];

const FAQSection = () => {
  return (
    <section id="faq" className="py-20">
      <div className="container mx-auto px-4 max-w-2xl">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-serif text-3xl md:text-5xl font-bold text-center mb-12"
        >
          Perguntas <span className="text-gradient-gold">Frequentes</span>
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <Accordion type="single" collapsible className="space-y-3">
            {faqs.map((faq, i) => (
              <AccordionItem key={i} value={`faq-${i}`} className="glass-card rounded-xl px-6 border-none">
                <AccordionTrigger className="text-foreground text-sm font-medium hover:no-underline hover:text-primary py-4">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground text-sm pb-4">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
};

export default FAQSection;
