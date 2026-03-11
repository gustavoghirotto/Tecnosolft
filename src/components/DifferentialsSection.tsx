import { motion } from "framer-motion";
import { Award, Wrench, Building2, Workflow } from "lucide-react";

const differentials = [
  { icon: Award, title: "Especialistas em Protheus e Fluig", description: "Equipe certificada com profundo conhecimento do ecossistema TOTVS Protheus e da plataforma Fluig." },
  { icon: Wrench, title: "Desenvolvimento Sob Medida", description: "Soluções customizadas em ADVPL e Fluig para as necessidades específicas do seu negócio." },
  { icon: Building2, title: "Projetos Corporativos", description: "Experiência comprovada em empresas de médio e grande porte." },
  { icon: Workflow, title: "Automação com Fluig", description: "Workflows BPM, formulários e integrações que eliminam processos manuais e aumentam a produtividade." },
];

const DifferentialsSection = () => {
  return (
    <section id="diferenciais" className="py-20 lg:py-28 gradient-hero relative overflow-hidden">
      <div className="absolute inset-0 opacity-5" style={{
        backgroundImage: "radial-gradient(circle at 1px 1px, hsl(0 0% 100%) 1px, transparent 0)",
        backgroundSize: "40px 40px"
      }} />
      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          className="text-center max-w-2xl mx-auto mb-14"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="text-sm font-semibold text-sky uppercase tracking-wider">Diferenciais</span>
          <h2 className="font-display text-3xl lg:text-4xl font-bold mt-2 mb-4" style={{ color: "hsl(0 0% 100%)" }}>
            Por que escolher a Tecnosoft?
          </h2>
          <p style={{ color: "hsl(210 20% 75%)" }}>
            Nossa expertise e comprometimento nos tornam o parceiro ideal para Protheus e Fluig.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {differentials.map((item, i) => (
            <motion.div
              key={item.title}
              className="text-center p-6 rounded-xl bg-primary/10 border border-primary/20 backdrop-blur-sm"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
            >
              <div className="w-14 h-14 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-4">
                <item.icon className="h-7 w-7 text-sky" />
              </div>
              <h3 className="font-display text-lg font-semibold mb-2" style={{ color: "hsl(0 0% 100%)" }}>{item.title}</h3>
              <p className="text-sm leading-relaxed" style={{ color: "hsl(210 20% 70%)" }}>{item.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default DifferentialsSection;
