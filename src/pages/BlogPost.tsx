import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, Calendar } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const blogPosts: Record<string, { title: string; date: string; category: string; content: string[] }> = {
  "automacao-processos-protheus": {
    title: "5 Benefícios da Automação de Processos no Protheus",
    date: "05 Mar 2026",
    category: "Automação",
    content: [
      "A automação de processos é uma das estratégias mais eficazes para empresas que desejam aumentar sua produtividade e reduzir custos operacionais. No contexto do ERP TOTVS Protheus, a automação pode transformar completamente a forma como sua empresa opera.",
      "1. Redução de Erros Manuais — Processos manuais estão sujeitos a falhas humanas. Com a automação no Protheus, tarefas repetitivas como lançamentos contábeis, geração de notas fiscais e conciliações bancárias são executadas com precisão, eliminando retrabalho e inconsistências.",
      "2. Aumento da Produtividade — Ao automatizar rotinas operacionais, sua equipe pode focar em atividades estratégicas. Fluxos automatizados de aprovação, geração de relatórios e integração entre módulos liberam tempo valioso dos colaboradores.",
      "3. Redução de Custos Operacionais — A automação diminui a necessidade de intervenção manual, o que se traduz em economia de tempo e recursos. Processos que antes demandavam horas podem ser concluídos em minutos.",
      "4. Maior Controle e Rastreabilidade — Processos automatizados geram logs detalhados, permitindo acompanhar cada etapa da operação. Isso facilita auditorias, garante conformidade fiscal e oferece visibilidade total sobre as operações.",
      "5. Escalabilidade — À medida que sua empresa cresce, os processos automatizados acompanham o volume sem necessidade de aumento proporcional de mão de obra. O Protheus permite configurar regras e gatilhos que se adaptam ao crescimento do negócio.",
      "Na Tecnosoft, ajudamos empresas a identificar oportunidades de automação no Protheus, implementando soluções personalizadas que geram resultados reais e mensuráveis. Entre em contato para saber como podemos otimizar seus processos.",
    ],
  },
  "integracao-api-rest-protheus": {
    title: "Integração via API REST no Protheus",
    date: "28 Fev 2026",
    category: "Desenvolvimento",
    content: [
      "A integração entre sistemas é essencial para empresas que utilizam múltiplas plataformas em suas operações. O TOTVS Protheus permite a conexão com diferentes soluções externas, como e-commerces, plataformas logísticas e ferramentas de análise de dados, criando um ambiente mais integrado e eficiente.",
      "As APIs REST são amplamente utilizadas para possibilitar a comunicação entre sistemas de forma estruturada e segura. Por meio delas, diferentes plataformas podem trocar informações automaticamente, reduzindo processos manuais e garantindo maior consistência nos dados.",
      "Ao integrar o Protheus com outras soluções, as empresas conseguem automatizar processos importantes e melhorar o fluxo de informações entre departamentos e sistemas. Isso contribui para operações mais ágeis e maior controle sobre os dados do negócio.",
      "Integrações bem planejadas também permitem ampliar as funcionalidades do ERP, conectando-o a ferramentas que apoiam áreas como vendas, logística, financeiro e análise de desempenho empresarial.",
      "Outro ponto importante é a confiabilidade das informações. Com sistemas conectados, os dados circulam de forma mais rápida e consistente, ajudando a reduzir erros e retrabalhos causados por processos manuais.",
      "Entre os cenários mais comuns estão integrações com lojas virtuais para sincronização de pedidos, conexão com plataformas de pagamento, integração com sistemas logísticos e envio de informações para ferramentas de análise e gestão.",
      "A Tecnosoft possui experiência em projetos de integração envolvendo o Protheus e diversas plataformas do mercado. Nossa equipe atua no planejamento e implementação de integrações seguras e eficientes, ajudando empresas a conectar seus sistemas e extrair o máximo valor de seu ERP.",
    ],
  },
  "migracao-versao-protheus": {
    title: "Migração de Versão do Protheus: O que você precisa saber",
    date: "20 Fev 2026",
    category: "Consultoria",
    content: [
      "A migração de versão do Protheus é um processo estratégico que exige planejamento cuidadoso para garantir que a operação da empresa não seja impactada. Neste artigo, compartilhamos as melhores práticas para uma migração segura e eficiente.",
      "Por que migrar? — Versões mais recentes do Protheus trazem melhorias de performance, novas funcionalidades, correções de segurança e compatibilidade com legislações atualizadas. Manter o sistema atualizado é fundamental para a competitividade do negócio.",
      "Planejamento é a Chave — Antes de iniciar a migração, é essencial realizar um diagnóstico completo do ambiente atual: identificar customizações, integrações, dicionários de dados personalizados e pontos de atenção específicos de cada módulo.",
      "Ambiente de Homologação — Nunca realize a migração diretamente no ambiente de produção. Crie um ambiente de homologação que replique fielmente o ambiente produtivo e realize todos os testes necessários antes da virada.",
      "Testes e Validação — Após a migração no ambiente de homologação, é fundamental validar cada módulo, testar rotinas críticas, verificar relatórios, conferir integrações e garantir que todas as customizações funcionem corretamente na nova versão.",
      "Treinamento da Equipe — Novas versões podem trazer mudanças na interface e nos fluxos de trabalho. Investir em treinamento garante que os usuários se adaptem rapidamente e aproveitem ao máximo as novas funcionalidades.",
      "A Tecnosoft acompanha todo o processo de migração, desde o diagnóstico inicial até o go-live, garantindo uma transição tranquila e sem surpresas. Conte com nossa experiência para manter seu Protheus sempre atualizado.",
    ],
  },
};

const BlogPost = () => {
  const { slug } = useParams<{ slug: string }>();
  const post = slug ? blogPosts[slug] : null;

  if (!post) {
    return (
      <>
        <Header />
        <main className="min-h-screen flex items-center justify-center">
          <div className="text-center">
            <h1 className="font-display text-2xl font-bold text-foreground mb-4">Artigo não encontrado</h1>
            <Link to="/#blog" className="text-primary font-medium hover:underline">
              Voltar ao blog
            </Link>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Header />
      <main className="pt-24 pb-20">
        <article className="container mx-auto px-4 max-w-3xl">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <Link
              to="/#blog"
              className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline mb-8"
            >
              <ArrowLeft className="h-4 w-4" /> Voltar ao blog
            </Link>

            <span className="text-xs font-semibold text-primary uppercase tracking-wider bg-primary/10 px-2.5 py-1 rounded-full">
              {post.category}
            </span>

            <h1 className="font-display text-3xl lg:text-4xl font-bold text-foreground mt-4 mb-4">
              {post.title}
            </h1>

            <div className="flex items-center gap-2 text-sm text-muted-foreground mb-10">
              <Calendar className="h-4 w-4" /> {post.date}
            </div>

            <div className="space-y-5">
              {post.content.map((paragraph, i) => (
                <p key={i} className="text-muted-foreground leading-relaxed text-base">
                  {paragraph}
                </p>
              ))}
            </div>
          </motion.div>
        </article>
      </main>
      <Footer />
    </>
  );
};

export default BlogPost;
