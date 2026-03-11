import { motion } from "framer-motion";
import { Settings, Code, Puzzle, Link2, Server, Headphones, Workflow, FileText, GitMerge } from "lucide-react";

const services = [
  {
    icon: Code,
    title: "Desenvolvimento ADVPL",
    description: "Criação de funcionalidades sob medida, rotinas customizadas, relatórios e pontos de entrada para o Protheus.",
  },
  {
    icon: Puzzle,
    title: "Customizações e Melhorias",
    description: "Adaptações no ERP para atender as necessidades específicas do seu negócio sem perder a aderência ao padrão.",
  },
  {
    icon: Link2,
    title: "Integração de Sistemas",
    description: "Conectamos o Protheus com ERPs, e-commerces e plataformas externas via APIs e web services.",
  },
  {
    icon: Server,
    title: "Implantação e Parametrização",
    description: "Implantação completa do Protheus com parametrização ajustada à realidade da sua empresa.",
  },
  {
    icon: Workflow,
    title: "Automação de Processos com Fluig",
    description: "Automatize aprovações de compras, cadastro de fornecedores e contratos com workflows inteligentes no TOTVS Fluig.",
  },
  {
    icon: GitMerge,
    title: "Workflows BPM no Fluig",
    description: "Criação de fluxos de trabalho BPM para padronizar e agilizar processos como abertura de chamados internos e aprovações.",
  },
  {
    icon: FileText,
    title: "Formulários Fluig",
    description: "Desenvolvimento de formulários personalizados no Fluig para coleta e gestão de dados integrados ao ERP Protheus.",
  },
  {
    icon: Link2,
    title: "Integração Fluig com Protheus",
    description: "Integração nativa entre Fluig e Protheus para sincronizar workflows, dados cadastrais e processos empresariais.",
  },
];

const ServicesSection = () => {
  return (
    <section id="servicos" className="py-20 lg:py-28 bg-muted/50">
      <div className="container mx-auto px-4">
        <motion.div
          className="text-center max-w-2xl mx-auto mb-14"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="text-sm font-semibold text-primary uppercase tracking-wider">Serviços</span>
          <h2 className="font-display text-3xl lg:text-4xl font-bold text-foreground mt-2 mb-4">
            Soluções completas para Protheus e Fluig
          </h2>
          <p className="text-muted-foreground">
            Oferecemos um portfólio completo de serviços para que sua empresa extraia o máximo do ERP Protheus e da plataforma TOTVS Fluig.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              className="group p-6 lg:p-8 rounded-xl bg-card border border-border shadow-card hover:shadow-elevated hover:-translate-y-1 transition-all duration-300"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
            >
              <div className="w-12 h-12 rounded-lg gradient-primary flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                <service.icon className="h-6 w-6 text-primary-foreground" />
              </div>
              <h3 className="font-display text-lg font-semibold text-foreground mb-2">{service.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{service.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
