import { motion } from "framer-motion";
import { ArrowRight, Calendar } from "lucide-react";
import { Link } from "react-router-dom";

const posts = [
  {
    title: "5 Benefícios da Automação de Processos no Protheus",
    excerpt: "Descubra como a automação pode reduzir custos e aumentar a eficiência da sua operação com o ERP Protheus.",
    date: "05 Mar 2026",
    category: "Automação",
    slug: "automacao-processos-protheus",
  },
  {
    title: "Integração via API REST no Protheus",
    excerpt: "Entenda como a integração via API REST permite conectar o Protheus a sistemas externos, ampliando as possibilidades de automação e troca de informações entre plataformas.",
    date: "28 Fev 2026",
    category: "Desenvolvimento",
    slug: "integracao-api-rest-protheus",
  },
  {
    title: "Migração de Versão do Protheus: O que você precisa saber",
    excerpt: "Planejamento, cuidados e melhores práticas para uma migração de versão segura e sem impactos na operação.",
    date: "20 Fev 2026",
    category: "Consultoria",
    slug: "migracao-versao-protheus",
  },
];

const BlogSection = () => {
  return (
    <section id="blog" className="py-20 lg:py-28 bg-muted/50">
      <div className="container mx-auto px-4">
        <motion.div
          className="text-center max-w-2xl mx-auto mb-14"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="text-sm font-semibold text-primary uppercase tracking-wider">Blog</span>
          <h2 className="font-display text-3xl lg:text-4xl font-bold text-foreground mt-2 mb-4">
            Conteúdo sobre tecnologia e ERP
          </h2>
          <p className="text-muted-foreground">
            Artigos, dicas e novidades sobre o universo TOTVS Protheus.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {posts.map((post, i) => (
            <motion.article
              key={post.title}
              className="group rounded-xl bg-card border border-border shadow-card overflow-hidden hover:shadow-elevated transition-shadow"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
            >
              <div className="h-2 gradient-primary" />
              <div className="p-6">
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-xs font-semibold text-primary uppercase tracking-wider bg-primary/10 px-2.5 py-1 rounded-full">
                    {post.category}
                  </span>
                  <span className="flex items-center gap-1 text-xs text-muted-foreground">
                    <Calendar className="h-3 w-3" /> {post.date}
                  </span>
                </div>
                <h3 className="font-display text-lg font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                  {post.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-4">{post.excerpt}</p>
                <Link to={`/blog/${post.slug}`} className="inline-flex items-center text-sm font-medium text-primary group-hover:gap-2 transition-all">
                  Ler mais <ArrowRight className="h-4 w-4 ml-1" />
                </Link>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BlogSection;
