import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Carlos Mendes",
    role: "Diretor de TI",
    company: "Indústria MegaPack",
    text: "A Tecnosoft transformou nossa operação com o Protheus. As customizações reduziram nosso tempo de fechamento fiscal em 60%.",
  },
  {
    name: "Fernanda Oliveira",
    role: "Gerente Financeira",
    company: "Grupo Visão",
    text: "O suporte técnico é excepcional. A equipe entende profundamente o Protheus e resolve qualquer questão com agilidade.",
  },
  {
    name: "Ricardo Santos",
    role: "CTO",
    company: "LogiTrans Transportes",
    text: "A integração do Protheus com nossas APIs de rastreamento foi impecável. Recomendo fortemente os serviços da Tecnosoft.",
  },
];

const TestimonialsSection = () => {
  return (
    <section className="py-20 lg:py-28 bg-muted/50">
      <div className="container mx-auto px-4">
        <motion.div
          className="text-center max-w-2xl mx-auto mb-14"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="text-sm font-semibold text-primary uppercase tracking-wider">Depoimentos</span>
          <h2 className="font-display text-3xl lg:text-4xl font-bold text-foreground mt-2 mb-4">
            O que nossos clientes dizem
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              className="p-6 lg:p-8 rounded-xl bg-card border border-border shadow-card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
            >
              <Quote className="h-8 w-8 text-primary/20 mb-4" />
              <p className="text-muted-foreground leading-relaxed mb-6 italic">"{t.text}"</p>
              <div className="flex items-center gap-1 mb-3">
                {[...Array(5)].map((_, j) => (
                  <Star key={j} className="h-4 w-4 fill-sky text-sky" />
                ))}
              </div>
              <p className="font-display font-semibold text-foreground">{t.name}</p>
              <p className="text-sm text-muted-foreground">{t.role} — {t.company}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
