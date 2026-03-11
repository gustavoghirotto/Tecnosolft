import { motion } from "framer-motion";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "Quais os benefícios de utilizar Fluig?",
    answer: "O Fluig oferece uma plataforma completa para gestão de processos, documentos e colaboração corporativa. Com ele é possível automatizar fluxos de trabalho, integrar sistemas como o Protheus, centralizar documentos, melhorar a comunicação entre equipes e aumentar a produtividade da empresa.",
  },
  {
    question: "Vocês trabalham com a versão mais recente do Protheus?",
    answer: "Sim, trabalhamos com todas as versões do Protheus, incluindo a versão 12 e as mais recentes com tecnologia HTML/web. Também apoiamos migrações de versões anteriores.",
  },
  {
    question: "Qual o prazo médio para uma implantação?",
    answer: "O prazo varia de acordo com o escopo do projeto. Uma implantação básica pode levar de 3 a 6 meses, enquanto projetos mais complexos podem demandar de 6 a 12 meses.",
  },
  {
    question: "Vocês oferecem suporte remoto?",
    answer: "Sim, oferecemos suporte remoto via telefone e acesso remoto. Também disponibilizamos atendimento presencial quando necessário.",
  },
  {
    question: "Qual a diferença entre customização e parametrização?",
    answer: "Parametrização utiliza os recursos nativos do Protheus ajustando configurações. Customização envolve desenvolvimento de código (ADVPL) para criar funcionalidades que não existem no sistema padrão.",
  },
];

const FAQSection = () => {
  return (
    <section className="py-20 lg:py-28 bg-background">
      <div className="container mx-auto px-4">
        <motion.div
          className="text-center max-w-2xl mx-auto mb-14"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="text-sm font-semibold text-primary uppercase tracking-wider">FAQ</span>
          <h2 className="font-display text-3xl lg:text-4xl font-bold text-foreground mt-2 mb-4">
            Perguntas Frequentes
          </h2>
        </motion.div>

        <motion.div
          className="max-w-3xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <Accordion type="single" collapsible className="space-y-3">
            {faqs.map((faq, i) => (
              <AccordionItem
                key={i}
                value={`item-${i}`}
                className="border border-border rounded-xl px-6 bg-card shadow-card"
              >
                <AccordionTrigger className="text-left font-display font-semibold text-foreground hover:text-primary hover:no-underline">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">
                  {faq.answer}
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
