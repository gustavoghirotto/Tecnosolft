const Footer = () => {
  return (
    <footer className="py-10 border-t border-border bg-card">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="font-display text-lg font-bold text-foreground">
            Tecno<span className="text-gradient">soft</span> Services
          </p>
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} Tecnosoft Services. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
