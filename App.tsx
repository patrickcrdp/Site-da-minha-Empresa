import React, { useState, useEffect } from 'react';
import { 
  Menu, X, Smartphone, Monitor, Rocket, Zap, 
  MousePointer2, Layers, Search, Code2, Wrench, 
  CheckCircle2, ArrowRight, Star
} from 'lucide-react';
import { motion } from 'framer-motion';
import ContactModal from './components/ContactModal';
import { Section } from './components/Section';

// --- Constants & Data ---

const WHATSAPP_NUMBER = "5511999999999"; // Example number
const WHATSAPP_LINK = `https://wa.me/${WHATSAPP_NUMBER}?text=Ol%C3%A1%2C%20gostaria%20de%20saber%20mais%20sobre%20cria%C3%A7%C3%A3o%20de%20sites.`;
const PAGE_SLUG = "nova-digital-home-v1"; // Identificador da página para o Backend

const NAV_LINKS = [
  { label: 'Início', href: '#hero' },
  { label: 'Diferenciais', href: '#diferenciais' },
  { label: 'Serviços', href: '#servicos' },
  { label: 'Resultados', href: '#prova-social' },
];

const SERVICES = [
  {
    title: "Criação de sites institucionais",
    icon: <Monitor className="w-8 h-8 text-orange-500" />,
    desc: "Plataformas robustas que comunicam a essência da sua marca."
  },
  {
    title: "Landing pages de alta conversão",
    icon: <Rocket className="w-8 h-8 text-orange-500" />,
    desc: "Páginas focadas em vendas e captação de leads qualificados."
  }
];

const DIFFERENTIALS = [
  {
    title: "Sites 100% personalizados",
    icon: <Code2 className="w-6 h-6" />,
    desc: "Nada de templates prontos. Criamos a identidade digital exclusiva do seu negócio."
  },
  {
    title: "Design profissional e estratégico",
    icon: <Monitor className="w-6 h-6" />,
    desc: "Layouts pensados para transmitir autoridade e guiar o usuário."
  },
  {
    title: "Alta performance e velocidade",
    icon: <Zap className="w-6 h-6" />,
    desc: "Carregamento ultrarrápido para não perder nenhum visitante."
  },
  {
    title: "Foco em conversão",
    icon: <MousePointer2 className="w-6 h-6" />,
    desc: "Estruturas otimizadas para transformar cliques em vendas."
  }
];

// WhatsApp Icon SVG Component
const WhatsAppIcon = ({ className }: { className?: string }) => (
  <svg 
    viewBox="0 0 24 24" 
    fill="currentColor" 
    className={className}
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
  </svg>
);

// --- Main Component ---

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      
      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
    setIsMenuOpen(false);
  };

  const openContact = () => setIsContactModalOpen(true);

  return (
    <div className="min-h-screen bg-brand-dark text-slate-200 overflow-x-hidden selection:bg-orange-500/30">
      <ContactModal 
        isOpen={isContactModalOpen} 
        onClose={() => setIsContactModalOpen(false)} 
        pageSlug={PAGE_SLUG}
      />

      {/* Floating WhatsApp Button */}
      <a
        href={WHATSAPP_LINK}
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-6 right-6 z-50 flex items-center justify-center w-16 h-16 bg-[#25D366] text-white rounded-full shadow-2xl hover:scale-110 hover:bg-[#20bd5a] transition-all duration-300 group"
        aria-label="Fale conosco no WhatsApp"
      >
        <span className="absolute inline-flex h-full w-full rounded-full bg-[#25D366] opacity-75 animate-ping"></span>
        <span className="relative">
          <WhatsAppIcon className="w-8 h-8" />
        </span>
      </a>

      {/* Navigation */}
      <nav 
        className={`fixed top-0 w-full z-40 transition-all duration-300 ${
          isScrolled ? 'bg-brand-dark/90 backdrop-blur-md shadow-lg border-b border-white/5' : 'bg-transparent'
        }`}
      >
        <div className="container mx-auto px-6 h-20 flex items-center justify-between">
          <a href="#" className="flex items-center gap-2 group" onClick={(e) => handleNavClick(e, '#hero')}>
            <div className="w-10 h-10 bg-gradient-to-tr from-orange-600 to-amber-500 rounded-lg flex items-center justify-center transform group-hover:rotate-3 transition-transform">
              <Code2 className="text-white w-6 h-6" />
            </div>
            <span className="text-xl font-bold text-white tracking-tight">Nova<span className="text-orange-500">Digital</span></span>
          </a>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <a 
                key={link.label}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="text-sm font-medium text-slate-300 hover:text-white transition-colors relative group"
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-orange-500 transition-all group-hover:w-full"></span>
              </a>
            ))}
            <button 
              onClick={openContact}
              className="bg-white/10 hover:bg-white/20 text-white px-5 py-2.5 rounded-full text-sm font-semibold transition-all border border-white/10 hover:border-orange-500/50"
            >
              Fale Conosco
            </button>
          </div>

          {/* Mobile Toggle */}
          <button 
            className="md:hidden text-white"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {/* Mobile Menu */}
        <div className={`md:hidden fixed inset-0 top-20 bg-brand-dark/95 backdrop-blur-xl transition-transform duration-300 ${isMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
          <div className="flex flex-col p-8 gap-6">
            {NAV_LINKS.map((link) => (
              <a 
                key={link.label}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="text-xl font-medium text-white border-b border-white/10 pb-4"
              >
                {link.label}
              </a>
            ))}
            <button 
              onClick={() => {
                openContact();
                setIsMenuOpen(false);
              }}
              className="mt-4 bg-orange-600 text-white w-full py-4 rounded-xl font-bold text-lg"
            >
              Fale Conosco
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="hero" className="relative min-h-screen flex items-center pt-20 overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-blue-900/30 via-slate-950 to-slate-950"></div>
        <div className="absolute top-1/4 right-0 w-[500px] h-[500px] bg-orange-500/10 rounded-full blur-[120px] pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[120px] pointer-events-none"></div>

        <div className="container mx-auto px-6 relative z-10 grid lg:grid-cols-2 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="text-left"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-400 text-xs font-bold uppercase tracking-wider mb-6">
              <span className="w-2 h-2 rounded-full bg-orange-500 animate-pulse"></span>
              Agência Especializada
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white leading-[1.15] mb-6">
              Sites profissionais que <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-amber-300">transformam visitantes</span> em clientes
            </h1>
            
            <h2 className="text-xl md:text-2xl text-slate-400 font-light mb-8 max-w-xl">
              Criação de sites profissionais feitos para gerar resultados reais.
            </h2>
            
            <p className="text-slate-300 leading-relaxed mb-8 max-w-lg">
              Criamos sites sob medida para o seu negócio, com design estratégico, performance e foco total em conversão. Nada de modelos genéricos — aqui o site trabalha para você.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <button 
                onClick={openContact}
                className="bg-orange-600 hover:bg-orange-500 text-white px-8 py-4 rounded-xl font-bold text-lg shadow-lg shadow-orange-600/20 transition-all hover:scale-105 flex items-center justify-center gap-2 group"
              >
                Fale com nosso consultor
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <a 
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noreferrer"
                className="px-8 py-4 rounded-xl font-bold text-white bg-[#25D366] hover:bg-[#128C7E] transition-all flex items-center justify-center shadow-lg shadow-green-500/20 hover:shadow-green-500/40"
              >
                <WhatsAppIcon className="w-5 h-5 mr-2" />
                Chamar no WhatsApp
              </a>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative hidden lg:block"
          >
            {/* Technological visual representation */}
            <div className="relative z-10">
               <img 
                 src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=800&auto=format&fit=crop" 
                 alt="Tecnologia e Inovação - Desenvolvimento Web" 
                 className="rounded-2xl shadow-2xl border border-white/10 mask-image-gradient"
                 style={{ maskImage: 'linear-gradient(to bottom, black 80%, transparent 100%)' }}
               />
               
               {/* Floating Cards */}
               <motion.div 
                 animate={{ y: [0, -20, 0] }}
                 transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                 className="absolute -bottom-10 -left-10 bg-slate-900/90 backdrop-blur p-4 rounded-xl border border-orange-500/30 shadow-xl"
               >
                 <div className="flex items-center gap-3">
                   <div className="p-2 bg-green-500/20 rounded-lg">
                     <Rocket className="text-green-400 w-6 h-6" />
                   </div>
                   <div>
                     <p className="text-xs text-slate-400">Performance</p>
                     <p className="text-lg font-bold text-white">99/100</p>
                   </div>
                 </div>
               </motion.div>

               <motion.div 
                 animate={{ y: [0, 20, 0] }}
                 transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                 className="absolute top-10 -right-10 bg-slate-900/90 backdrop-blur p-4 rounded-xl border border-blue-500/30 shadow-xl"
               >
                 <div className="flex items-center gap-3">
                   <div className="p-2 bg-blue-500/20 rounded-lg">
                     <CheckCircle2 className="text-blue-400 w-6 h-6" />
                   </div>
                   <div>
                     <p className="text-xs text-slate-400">Status</p>
                     <p className="text-lg font-bold text-white">Online</p>
                   </div>
                 </div>
               </motion.div>
            </div>
            
            {/* Glow behind image */}
            <div className="absolute inset-0 bg-gradient-to-tr from-orange-500/20 to-blue-600/20 blur-3xl -z-10"></div>
          </motion.div>
        </div>
        
        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce text-slate-500">
          <MousePointer2 className="w-6 h-6" />
        </div>
      </section>

      {/* Diferenciais */}
      <Section id="diferenciais" className="bg-slate-950 relative">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="order-2 lg:order-1 relative">
               <div className="absolute inset-0 bg-gradient-to-r from-orange-500/20 to-purple-500/20 blur-3xl -z-10"></div>
               <img 
                 src="https://images.unsplash.com/photo-1517292987719-0369a794ec0f?q=80&w=800&auto=format&fit=crop" 
                 alt="Mockups de sites responsivos em vários dispositivos" 
                 className="rounded-lg shadow-2xl border border-white/5 opacity-90 hover:opacity-100 transition-opacity duration-500"
               />
            </div>
            
            <div className="order-1 lg:order-2">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
                Por que escolher nossa empresa para criar seu site?
              </h2>
              <p className="text-slate-400 text-lg mb-8 leading-relaxed">
                Você não precisa apenas de um site bonito.
                Você precisa de uma ferramenta digital que gere credibilidade, atraia clientes e apoie o crescimento do seu negócio.
              </p>

              <div className="grid sm:grid-cols-2 gap-6">
                {DIFFERENTIALS.map((item, idx) => (
                  <div 
                    key={idx} 
                    className="glass-card p-6 rounded-xl hover:border-orange-500/30 transition-all hover:-translate-y-1 group"
                  >
                    <div className="w-12 h-12 bg-slate-800 rounded-lg flex items-center justify-center mb-4 group-hover:bg-orange-600/20 group-hover:text-orange-500 transition-colors text-slate-300">
                      {item.icon}
                    </div>
                    <h3 className="text-white font-semibold mb-2">{item.title}</h3>
                    <p className="text-sm text-slate-400">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* Serviços */}
      <Section id="servicos" className="bg-brand-dark relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-px bg-gradient-to-r from-transparent via-orange-500/50 to-transparent"></div>
        
        <div className="container mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-orange-500 font-semibold tracking-wider text-sm uppercase">O que fazemos</span>
            <h2 className="text-3xl md:text-5xl font-bold text-white mt-3 mb-6">
              Soluções digitais completas para sua presença online
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {SERVICES.map((service, idx) => (
              <div 
                key={idx}
                className="group relative bg-slate-900 border border-slate-800 p-8 rounded-2xl hover:border-orange-500/40 transition-all duration-300 overflow-hidden"
              >
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-orange-600 to-amber-500 transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300"></div>
                <div className="mb-6 bg-slate-800/50 w-16 h-16 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  {service.icon}
                </div>
                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-orange-400 transition-colors">
                  {service.title}
                </h3>
                <p className="text-slate-400 leading-relaxed">
                  {service.desc}
                </p>
              </div>
            ))}
            
            {/* Visual Filler for Grid Balance */}
            <div className="relative bg-gradient-to-br from-orange-600 to-amber-600 rounded-2xl p-8 flex flex-col justify-center items-center text-center overflow-hidden">
              <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10"></div>
              <h3 className="text-2xl font-bold text-white mb-4 relative z-10">
                Tem um projeto único?
              </h3>
              <p className="text-white/90 mb-6 relative z-10">
                Desenvolvemos soluções customizadas para sua necessidade específica.
              </p>
              <button 
                onClick={openContact}
                className="bg-white text-orange-600 px-6 py-3 rounded-full font-bold hover:bg-slate-100 transition-colors shadow-lg relative z-10"
              >
                Fale Conosco
              </button>
            </div>
          </div>
        </div>
      </Section>

      {/* Prova Social */}
      <Section id="prova-social" className="bg-slate-950 py-24 border-y border-white/5">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
                Resultados que geram <span className="text-orange-500">confiança</span>
              </h2>
              <p className="text-slate-400 text-lg mb-10">
                Nossa trajetória é marcada pelo sucesso dos nossos clientes. Cada projeto é uma nova oportunidade de inovação.
              </p>
              
              <div className="grid grid-cols-2 gap-8 mb-10">
                <div>
                  <h3 className="text-4xl font-bold text-white mb-1">+200</h3>
                  <p className="text-slate-500 font-medium">Projetos Entregues</p>
                </div>
                <div>
                  <h3 className="text-4xl font-bold text-white mb-1">98%</h3>
                  <p className="text-slate-500 font-medium">Satisfação</p>
                </div>
                <div>
                  <h3 className="text-4xl font-bold text-white mb-1">+150</h3>
                  <p className="text-slate-500 font-medium">Clientes Atendidos</p>
                </div>
                <div>
                  <h3 className="text-4xl font-bold text-white mb-1">24/7</h3>
                  <p className="text-slate-500 font-medium">Suporte Ativo</p>
                </div>
              </div>

              <div className="flex gap-4 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
                {/* Simulated Logo Placeholders */}
                <div className="h-8 w-24 bg-white/20 rounded"></div>
                <div className="h-8 w-24 bg-white/20 rounded"></div>
                <div className="h-8 w-24 bg-white/20 rounded"></div>
                <div className="h-8 w-24 bg-white/20 rounded"></div>
              </div>
            </div>

            <div className="relative">
              <div className="absolute -inset-4 bg-orange-500/20 rounded-2xl blur-xl transform rotate-3"></div>
              <div className="bg-slate-900 border border-slate-800 p-8 rounded-2xl relative shadow-2xl">
                <div className="flex text-amber-400 mb-4">
                  <Star className="fill-current w-5 h-5" />
                  <Star className="fill-current w-5 h-5" />
                  <Star className="fill-current w-5 h-5" />
                  <Star className="fill-current w-5 h-5" />
                  <Star className="fill-current w-5 h-5" />
                </div>
                <blockquote className="text-xl text-slate-200 italic leading-relaxed mb-6">
                  "Depois do novo site, nossa empresa passou muito mais credibilidade e começamos a receber contatos todos os dias. O investimento se pagou no primeiro mês."
                </blockquote>
                <div className="flex items-center gap-4">
                  <img src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=100&auto=format&fit=crop" alt="Carlos Mendes - CEO TechStart Ltd." className="w-12 h-12 rounded-full border-2 border-orange-500" />
                  <div>
                    <cite className="not-italic font-bold text-white block">Carlos Mendes</cite>
                    <span className="text-sm text-slate-500">CEO, TechStart Ltd.</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* CTA Final */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-orange-600/10"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-brand-dark via-transparent to-brand-dark"></div>
        
        <div className="container mx-auto px-6 relative z-10 text-center max-w-4xl">
          <motion.div
             initial={{ scale: 0.9, opacity: 0 }}
             whileInView={{ scale: 1, opacity: 1 }}
             viewport={{ once: true }}
             transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
              Pronto para ter um site que realmente representa o seu negócio?
            </h2>
            <p className="text-xl text-slate-300 mb-10 leading-relaxed">
              Dê o próximo passo e fale com um especialista que vai entender sua necessidade e indicar a melhor solução digital.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
               <button 
                  onClick={openContact}
                  className="bg-orange-600 hover:bg-orange-500 text-white px-10 py-5 rounded-full font-bold text-xl shadow-lg shadow-orange-600/30 transition-all hover:scale-105"
                >
                  Fale com nosso consultor
                </button>
            </div>
            
            <div className="mt-12">
               <img 
                 src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?q=80&w=600&auto=format&fit=crop" 
                 alt="Consultoria Estratégica e Planejamento" 
                 className="mx-auto rounded-xl shadow-2xl border border-white/10 opacity-60 hover:opacity-80 transition-opacity"
               />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-950 border-t border-white/5 pt-16 pb-8">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
            <div className="lg:col-span-2">
              <div className="flex items-center gap-2 mb-6">
                <div className="w-8 h-8 bg-orange-600 rounded-lg flex items-center justify-center">
                  <Code2 className="text-white w-5 h-5" />
                </div>
                <span className="text-xl font-bold text-white">Nova<span className="text-orange-500">Digital</span></span>
              </div>
              <p className="text-slate-400 mb-6 max-w-sm">
                Sua empresa digital começa com um site profissional. Especialistas em criação de sites modernos, estratégicos e focados em resultados.
              </p>
            </div>
            
            <div>
              <h4 className="text-white font-bold mb-6">Navegação</h4>
              <ul className="space-y-3">
                {NAV_LINKS.map((link) => (
                  <li key={link.label}>
                    <a href={link.href} onClick={(e) => handleNavClick(e, link.href)} className="text-slate-400 hover:text-orange-500 transition-colors text-sm">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-white font-bold mb-6">Contato</h4>
              <ul className="space-y-4">
                <li className="flex items-start gap-3 text-slate-400 text-sm">
                  <Smartphone className="w-5 h-5 text-orange-500 shrink-0" />
                  <span>
                    (00) 00000-0000<br/>
                    <span className="text-slate-500 text-xs">Seg-Sex, 9h às 18h</span>
                  </span>
                </li>
                <li className="flex items-center gap-3 text-slate-400 text-sm">
                   <div className="w-5 h-5 flex items-center justify-center">
                     <span className="text-orange-500 font-bold">@</span>
                   </div>
                   <a href="mailto:contato@seudominio.com" className="hover:text-white">contato@seudominio.com</a>
                </li>
                <li className="flex items-start gap-3 text-slate-400 text-sm">
                   <div className="w-5 h-5 flex items-center justify-center">
                     <span className="text-orange-500">📍</span>
                   </div>
                   <span>Atendimento em todo o Brasil</span>
                </li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-white/5 pt-8 text-center md:text-left flex flex-col md:flex-row justify-between items-center text-slate-500 text-sm">
            <p>&copy; 2026 NovaDigital. Todos os direitos reservados.</p>
            <div className="flex gap-6 mt-4 md:mt-0">
              <a href="#" className="hover:text-white transition-colors">Termos</a>
              <a href="#" className="hover:text-white transition-colors">Privacidade</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;