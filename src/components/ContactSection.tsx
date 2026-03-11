import { useState } from "react";
import { motion } from "framer-motion";
import { Send, MessageCircle, MapPin, Mail, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";

const ContactSection = () => {
  const [form, setForm] = useState({ name: "", company: "", email: "", phone: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      toast.error("Por favor, preencha os campos obrigatórios.");
      return;
    }
    toast.success("Mensagem enviada com sucesso! Entraremos em contato em breve.");
    setForm({ name: "", company: "", email: "", phone: "", message: "" });
  };

  const whatsappUrl = `https://wa.me/5519998497650?text=${encodeURIComponent("Olá, gostaria de solicitar uma consultoria sobre o ERP Protheus.")}`;

  return (
    <section id="contato" className="py-20 lg:py-28 bg-background">
      <div className="container mx-auto px-4">
        <motion.div
          className="text-center max-w-2xl mx-auto mb-14"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="text-sm font-semibold text-primary uppercase tracking-wider">Contato</span>
          <h2 className="font-display text-3xl lg:text-4xl font-bold text-foreground mt-2 mb-4">
            Fale com a gente
          </h2>
          <p className="text-muted-foreground">
            Solicite uma consultoria ou tire suas dúvidas. Estamos prontos para ajudar.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-10 max-w-5xl mx-auto">
          {/* Form */}
          <motion.form
            onSubmit={handleSubmit}
            className="lg:col-span-3 space-y-4 p-8 rounded-xl bg-card border border-border shadow-card"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="grid sm:grid-cols-2 gap-4">
              <Input
                placeholder="Nome *"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />
              <Input
                placeholder="Empresa"
                value={form.company}
                onChange={(e) => setForm({ ...form, company: e.target.value })}
              />
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              <Input
                type="email"
                placeholder="E-mail *"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
              />
              <Input
                placeholder="Telefone"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
              />
            </div>
            <Textarea
              placeholder="Mensagem *"
              rows={5}
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
            />
            <Button type="submit" size="lg" className="w-full gradient-primary border-0">
              <Send className="mr-2 h-4 w-4" /> Enviar Mensagem
            </Button>
          </motion.form>

          {/* Info */}
          <motion.div
            className="lg:col-span-2 space-y-6"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 p-5 rounded-xl border border-border bg-card shadow-card hover:shadow-elevated hover:border-primary/30 transition-all"
            >
              <div className="w-12 h-12 rounded-lg bg-green-500/10 flex items-center justify-center flex-shrink-0">
                <MessageCircle className="h-6 w-6 text-green-500" />
              </div>
              <div>
                <p className="font-display font-semibold text-foreground">WhatsApp</p>
                <p className="text-sm text-muted-foreground">Fale conosco agora</p>
              </div>
            </a>

            {[
              { icon: Mail, label: "contato@tecnosoftservice.com.br", href: "mailto:contato@tecnosoftservice.com.br" },
              { icon: Phone, label: "(19) 99849-7650", href: "tel:+5511999999999" },
              { icon: Phone, label: "(11) 96647-9137", href: "tel:+5511988888888" },
              { icon: MapPin, label: "São Paulo, SP — Brasil", href: "#" },
            ].map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="flex items-center gap-4 p-5 rounded-xl border border-border bg-card shadow-card hover:shadow-elevated hover:border-primary/30 transition-all"
              >
                <div className="w-12 h-12 rounded-lg gradient-primary flex items-center justify-center flex-shrink-0">
                  <item.icon className="h-5 w-5 text-primary-foreground" />
                </div>
                <p className="text-sm font-medium text-foreground">{item.label}</p>
              </a>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;

