import { motion } from "framer-motion";
import { ArrowRight, Shield, Zap, Code2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroBg from "@/assets/hero-bg.jpg";

const HeroSection = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroBg})` }}
      />
      <div className="absolute inset-0 gradient-hero opacity-90" />

      {/* Grid pattern overlay */}
      <div className="absolute inset-0 opacity-5" style={{
        backgroundImage: "linear-gradient(hsl(0 0% 100% / 0.1) 1px, transparent 1px), linear-gradient(90deg, hsl(0 0% 100% / 0.1) 1px, transparent 1px)",
        backgroundSize: "60px 60px"
      }} />

      <div className="container mx-auto px-4 relative z-10 pt-20">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold tracking-wider uppercase bg-primary/20 text-sky mb-6 border border-primary/30">
              Especialistas em Protheus e Fluig
            </span>
          </motion.div>

          <motion.h1
            className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6"
            style={{ color: "hsl(0 0% 100%)" }}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
          >
            Consultoria e Desenvolvimento para{" "}
            <span className="text-sky">Protheus e Fluig</span>
          </motion.h1>

          <motion.p
            className="text-lg sm:text-xl leading-relaxed mb-8 max-w-2xl"
            style={{ color: "hsl(210 20% 80%)" }}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            Soluções personalizadas em TOTVS Protheus e automação de processos com Fluig para transformar a gestão da sua empresa.
            Integração, workflows e performance com quem entende do assunto.
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row gap-4"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.45 }}
          >
            <Button asChild size="lg" className="gradient-primary border-0 text-base px-8 h-12">
              <a href="#contato">
                Entre em Contato Conosco <ArrowRight className="ml-2 h-5 w-5" />
              </a>
            </Button>
            <Button asChild size="lg" variant="outline" className="text-base px-8 h-12 border-primary/40 bg-primary/10 hover:bg-primary/20" style={{ color: "hsl(0 0% 100%)" }}>
              <a href="#servicos">Conheça Nossos Serviços</a>
            </Button>
          </motion.div>
        </div>

        {/* Stats */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-16 lg:mt-24 max-w-2xl"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          {[
            { icon: Shield, label: "Projetos entregues", value: "100+" },
            { icon: Zap, label: "Anos de experiência", value: "15+" },
            { icon: Code2, label: "Clientes ativos", value: "50+" },
          ].map((stat) => (
            <div key={stat.label} className="flex items-center gap-4 bg-primary/10 border border-primary/20 rounded-xl p-4">
              <stat.icon className="h-8 w-8 text-sky flex-shrink-0" />
              <div>
                <p className="text-2xl font-bold font-display" style={{ color: "hsl(0 0% 100%)" }}>{stat.value}</p>
                <p className="text-sm" style={{ color: "hsl(210 20% 70%)" }}>{stat.label}</p>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
