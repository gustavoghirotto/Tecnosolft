import { motion } from "framer-motion";
import { Target, Eye, Heart } from "lucide-react";

const values = [
  {
    icon: Target,
    title: "Missão",
    description: "Entregar soluções tecnológicas com Protheus e Fluig que promovam automação, eficiência e crescimento sustentável para nossos clientes.",
  },
  {
    icon: Eye,
    title: "Visão",
    description: "Ser referência nacional em consultoria e desenvolvimento para o ecossistema TOTVS Protheus.",
  },
  {
    icon: Heart,
    title: "Valores",
    description: "Comprometimento, inovação, transparência, qualidade e foco no resultado do cliente.",
  },
];

const AboutSection = () => {
  return (
    <section id="sobre" className="py-20 lg:py-28 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-sm font-semibold text-primary uppercase tracking-wider">Sobre Nós</span>
            <h2 className="font-display text-3xl lg:text-4xl font-bold text-foreground mt-2 mb-6">
              Especialistas em TOTVS Protheus desde o início
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              A <strong className="text-foreground">Tecnosoft Services</strong> nasceu da paixão por tecnologia e pela vontade de transformar a forma como empresas utilizam o ERP Protheus e a plataforma TOTVS Fluig. Com mais de 15 anos de experiência, nossa equipe é formada por profissionais certificados que já atuaram em projetos de grande porte nos mais diversos segmentos.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Nossa expertise abrange desde a implantação completa do Protheus até o desenvolvimento de soluções customizadas em ADVPL, além de automação de processos com Fluig — criando workflows BPM, formulários e integrações que eliminam tarefas manuais e aumentam a produtividade empresarial.
            </p>
          </motion.div>

          <motion.div
            className="grid gap-6"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            {values.map((item, i) => (
              <div
                key={item.title}
                className="flex gap-5 p-6 rounded-xl bg-card shadow-card border border-border hover:shadow-elevated transition-shadow"
              >
                <div className="flex-shrink-0 w-12 h-12 rounded-lg gradient-primary flex items-center justify-center">
                  <item.icon className="h-6 w-6 text-primary-foreground" />
                </div>
                <div>
                  <h3 className="font-display text-lg font-semibold text-foreground mb-1">{item.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{item.description}</p>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
