import { motion } from "framer-motion";
import { Workflow, Globe, CheckCircle, TrendingUp } from "lucide-react";

const solutions = [
  {
    icon: Workflow,
    title: "Automação de Processos",
    description: "Eliminamos tarefas manuais e repetitivas com workflows no Protheus e Fluig — automatize aprovações de compras, solicitações de reembolso, cadastro de fornecedores e abertura de chamados internos.",
  },
  {
    icon: Globe,
    title: "Integração com APIs",
    description: "Conectamos o Protheus e o Fluig a marketplaces, bancos, transportadoras, plataformas fiscais e qualquer sistema externo via REST/SOAP.",
  },
  {
    icon: CheckCircle,
    title: "Automação de Aprovações",
    description: "Fluxos inteligentes para aprovação de contratos, compras com rastreabilidade completa, reduzindo processos manuais e gargalos operacionais.",
  },
  {
    icon: TrendingUp,
    title: "Aumento de Produtividade",
    description: "Integração entre ERP e workflows Fluig para eliminar retrabalho, acelerar processos e garantir maior eficiência em toda a operação empresarial.",
  },
];

const SolutionsSection = () => {
  return (
    <section id="solucoes" className="py-20 lg:py-28 bg-background">
      <div className="container mx-auto px-4">
        <motion.div
          className="text-center max-w-2xl mx-auto mb-14"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="text-sm font-semibold text-primary uppercase tracking-wider">Soluções</span>
          <h2 className="font-display text-3xl lg:text-4xl font-bold text-foreground mt-2 mb-4">
            Tecnologia que transforma resultados
          </h2>
          <p className="text-muted-foreground">
            Soluções estratégicas para empresas que buscam mais eficiência e competitividade com o ERP Protheus.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {solutions.map((solution, i) => (
            <motion.div
              key={solution.title}
              className="relative p-8 rounded-xl border border-border bg-card overflow-hidden group hover:border-primary/30 transition-colors"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
            >
              <div className="absolute top-0 right-0 w-32 h-32 gradient-primary opacity-5 rounded-full -translate-y-1/2 translate-x-1/2 group-hover:opacity-10 transition-opacity" />
              <solution.icon className="h-10 w-10 text-primary mb-5" />
              <h3 className="font-display text-xl font-semibold text-foreground mb-3">{solution.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{solution.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SolutionsSection;
