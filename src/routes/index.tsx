import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { Menu, X, ChevronLeft, ChevronRight, Shield, Sparkles, Wrench, PaintBucket, Car, Gem, ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import heroPainting from "@/assets/hero-painting.jpg";
import pintorEstufa from "@/assets/pintor-estufa.jpg";
import { AnimatedCounter } from "@/components/AnimatedCounter";

const NAV_ITEMS = [
  { id: "home", label: "Home" },
  { id: "servicos", label: "Serviços" },
  { id: "sobre", label: "Quem Somos" },
  { id: "galeria", label: "Galeria" },
  { id: "depoimentos", label: "Depoimentos" },
  { id: "contato", label: "Localização" },
];

const TRANSFORMATION_CASES = [
  {
    caption: "VW GOLF TSI · FUNILARIA E PINTURA",
    images: [
      {
        label: "ANTES",
        src: "/images/golf-antes.jpeg",
        alt: "Frente do VW Golf TSI antes da funilaria e pintura",
        objectPosition: "center 70%",
      },
      {
        label: "DEPOIS",
        src: "/images/golf-depois.jpeg",
        alt: "Frente do VW Golf TSI após funilaria e pintura",
        objectPosition: "center 70%",
      },
    ],
  },
];

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Dragster Reparações Automobilísticas — Funilaria e Pintura há 30 anos" },
      {
        name: "description",
        content:
          "Funilaria, pintura, polimento e martelinho de ouro com mais de 30 anos de excelência. Precisão técnica e paixão por carros em cada reparo.",
      },
      { property: "og:title", content: "Dragster Reparações Automobilísticas" },
      {
        property: "og:description",
        content:
          "Três décadas de maestria em funilaria, pintura e restauração automotiva.",
      },
    ],
  }),
  component: Index,
});

function Index() {
  const [scrollY, setScrollY] = useState(0);
  const [activeSection, setActiveSection] = useState<string>("home");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActiveSection(visible.target.id);
      },
      { rootMargin: "-40% 0px -50% 0px", threshold: [0, 0.25, 0.5, 1] }
    );
    NAV_ITEMS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const handleNavClick = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
    setActiveSection(id);
    setMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-light text-dark font-body selection:bg-brand-yellow selection:text-dark">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 flex items-center justify-between border-b border-white/10 bg-dark/95 backdrop-blur px-6 py-4 text-white">
        <a
          href="#home"
          onClick={(e) => handleNavClick(e, "home")}
          className="flex items-center gap-2"
        >
          <div className="flex h-8 w-8 items-center justify-center bg-brand-red font-display text-xl font-black italic tracking-tighter">
            D
          </div>
          <span className="font-display text-lg font-bold uppercase tracking-tight">
            Dragster
          </span>
        </a>

        {/* Desktop menu */}
        <div className="hidden items-center gap-8 font-mono text-xs uppercase tracking-wide md:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => handleNavClick(e, item.id)}
                className={`relative py-1 transition-colors duration-300 hover:text-brand-yellow ${
                  isActive ? "text-brand-yellow" : "text-white"
                }`}
              >
                {item.label}
                <span
                  className={`absolute -bottom-1 left-0 h-px bg-brand-yellow transition-all duration-300 ${
                    isActive ? "w-full" : "w-0"
                  }`}
                />
              </a>
            );
          })}
        </div>

        {/* Mobile hamburger */}
        <button
          type="button"
          aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((v) => !v)}
          className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/20 text-white transition-all duration-500 ease-out-expo hover:scale-105 hover:border-brand-yellow hover:text-brand-yellow active:scale-95 motion-reduce:transition-none md:hidden"
        >
          <span className="relative flex h-[18px] w-[18px] items-center justify-center">
            <Menu
              aria-hidden="true"
              size={18}
              className={`absolute transition-all duration-500 ease-out-expo motion-reduce:transition-none ${
                menuOpen ? "rotate-90 scale-50 opacity-0" : "rotate-0 scale-100 opacity-100"
              }`}
            />
            <X
              aria-hidden="true"
              size={18}
              className={`absolute transition-all duration-500 ease-out-expo motion-reduce:transition-none ${
                menuOpen ? "rotate-0 scale-100 opacity-100" : "-rotate-90 scale-50 opacity-0"
              }`}
            />
          </span>
        </button>

        {/* Mobile drawer */}
        <div
          className={`absolute left-0 right-0 top-full origin-top overflow-hidden rounded-b-2xl border-b border-white/10 bg-dark transition-all duration-500 ease-out-expo motion-reduce:transition-none md:hidden ${
            menuOpen
              ? "translate-y-0 scale-y-100 opacity-100"
              : "pointer-events-none -translate-y-2 scale-y-95 opacity-0"
          }`}
        >
          <div className="flex flex-col font-mono text-xs uppercase tracking-wide">
            {NAV_ITEMS.map((item, index) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => handleNavClick(e, item.id)}
                  style={{ transitionDelay: menuOpen ? `${index * 45}ms` : "0ms" }}
                  aria-current={isActive ? "location" : undefined}
                  className={`border-t border-white/5 px-6 py-4 transition-all duration-400 ease-out-expo motion-reduce:transition-none ${
                    menuOpen ? "translate-y-0 opacity-100" : "-translate-y-1 opacity-0"
                  } ${
                    isActive
                      ? "bg-white/5 text-brand-yellow"
                      : "text-white/80 hover:bg-white/5 hover:text-brand-yellow"
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section
        id="home"
        className="relative overflow-hidden bg-dark pb-16 pt-24 text-white min-h-[90vh] flex items-center"
      >
        <div
          className="pointer-events-none absolute inset-0 z-0 bg-cover bg-center will-change-transform"
          style={{
            backgroundImage: `url(${heroPainting})`,
            transform: `translate3d(0, ${scrollY * 0.4}px, 0) scale(1.15)`,
          }}
          aria-hidden="true"
        />
        <div className="pointer-events-none absolute inset-0 z-0 bg-gradient-to-r from-dark via-dark/85 to-dark/40" />
        <div className="pointer-events-none absolute inset-0 z-0 bg-gradient-to-t from-dark via-transparent to-dark/60" />
        <div className="container relative z-10 mx-auto px-6">
          <div className="max-w-4xl">
            <div className="animate-slide-up mb-6 inline-block rounded-md bg-brand-yellow px-3 py-1 font-mono text-xs font-bold uppercase tracking-wide text-dark">
              Excelência há mais de 30 anos
            </div>
            <h1 className="animate-slide-up mb-8 font-display text-[clamp(2.5rem,12.3vw,3rem)] font-black uppercase leading-[0.95] [animation-delay:100ms] md:text-8xl">
              DRAGSTER REPARAÇÕES
              <span className="hidden md:inline">
                <br />
                <span className="text-brand-red">AUTOMOBILÍSTICAS</span>.
              </span>
              <span className="md:hidden">.</span>
            </h1>
            <p className="animate-slide-up mb-12 max-w-2xl text-pretty text-xl font-light text-white/70 [animation-delay:200ms] md:text-2xl">
              Três décadas de maestria em funilaria, pintura e restauração. Onde a
              precisão técnica encontra a paixão por carros.
            </p>
            <div className="animate-slide-up flex flex-col gap-4 [animation-delay:300ms] sm:flex-row">
              <a
                href="https://wa.me/5519974157565"
                target="_blank"
                rel="noopener noreferrer"
                className="animate-cta-pulse group relative overflow-hidden rounded-xl bg-brand-red px-8 py-4 text-center text-sm font-bold uppercase tracking-widest text-white shadow-[0_10px_30px_-10px_rgba(220,38,38,0.6)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_20px_40px_-12px_rgba(220,38,38,0.8)] active:translate-y-0"
              >
                <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full" />
                <span className="relative">Fale pelo WhatsApp</span>
              </a>
              <a
                href="#servicos"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById("servicos")?.scrollIntoView({ behavior: "smooth", block: "start" });
                }}
                className="group relative overflow-hidden rounded-xl border border-white/20 px-8 py-4 text-center text-sm font-bold uppercase tracking-widest transition-all duration-300 hover:-translate-y-0.5 hover:border-brand-yellow hover:text-dark hover:shadow-[0_20px_40px_-12px_rgba(250,204,21,0.55)] active:translate-y-0"
              >
                <span className="absolute inset-0 -translate-x-full bg-brand-yellow transition-transform duration-500 ease-out group-hover:translate-x-0" />
                <span className="relative">Ver Serviços →</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Banner */}
      <section className="relative overflow-hidden bg-dark py-20">
        <div className="pointer-events-none absolute inset-0 bg-[url('https://images.unsplash.com/photo-1619648231407-1fe529eafa50?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center opacity-10" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-dark via-dark/90 to-dark/70" />
        <div className="container relative z-10 mx-auto px-6 text-center">
          <p className="mb-4 font-mono text-xs uppercase tracking-wide text-brand-yellow">
            Tradição &middot; Qualidade &middot; Confiança
          </p>
          <Reveal>
            <h2 className="mx-auto mb-8 max-w-3xl font-display text-3xl font-black leading-tight text-white md:text-5xl">
              Mais de três décadas cuidando de cada detalhe do seu veículo
            </h2>
          </Reveal>
          <p className="mx-auto mb-10 max-w-xl text-lg leading-[1.55] text-copy-muted-on-dark">
            De pequenos reparos a recuperações completas, tratamos cada carro como se fosse nosso.
          </p>
          <a
            href="https://wa.me/5519974157565"
            target="_blank"
            rel="noopener noreferrer"
            className="animate-cta-pulse group relative inline-block overflow-hidden rounded-xl bg-brand-red px-8 py-4 text-sm font-bold uppercase tracking-widest text-white shadow-[0_10px_30px_-10px_rgba(220,38,38,0.6)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_20px_40px_-12px_rgba(220,38,38,0.8)] active:translate-y-0"
          >
            <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full" />
            <span className="relative">Fale Conosco no WhatsApp</span>
          </a>
        </div>
      </section>

      {/* Services */}
      <section id="servicos" className="bg-light py-24">
        <div className="container mx-auto px-6">
          <div className="mb-16 flex flex-col items-end justify-between gap-4 md:flex-row">
            <Reveal className="w-full md:w-auto">
              <h2 className="font-display text-3xl font-black uppercase leading-none sm:text-4xl md:text-5xl">
                Nossas <span className="text-brand-red">Especialidades</span>
              </h2>
            </Reveal>
            <div className="h-px w-full bg-dark/10 md:w-1/3" />
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[
              {
                n: "01",
                Icon: Shield,
                title: "Recuperação de Parachoques",
                desc: "Recuperamos parachoques danificados, corrigindo riscos, trincas e deformações com acabamento profissional. Restauramos a aparência original da peça e, quando possível, evitamos a substituição, proporcionando uma solução mais econômica e eficiente.",
              },
              {
                n: "02",
                Icon: Sparkles,
                title: "Micro Reparos Automotivos",
                desc: "Corrigimos pequenos riscos, amassados e imperfeições do veículo com reparos detalhados, preservando a pintura original sempre que possível e mantendo o acabamento de fábrica.",
              },
              {
                n: "03",
                Icon: Wrench,
                title: "Recuperação Pós-Colisão",
                desc: "Reparamos veículos envolvidos em colisões, realizando alinhamento, substituição e recuperação de peças para devolver segurança e estética ao automóvel.",
              },
              {
                n: "04",
                Icon: PaintBucket,
                title: "Pintura Automotiva",
                desc: "Pintura profissional com preparação detalhada, ajuste de tonalidade e acabamento de alta qualidade para deixar seu veículo com aparência renovada.",
              },
              {
                n: "05",
                Icon: Car,
                title: "Funilaria Nacional e Importada",
                desc: "Serviços completos de funilaria para veículos nacionais e importados. Trabalhamos com reparos estruturais, correções de amassados e recuperação de peças com cuidado em cada detalhe.",
              },
              {
                n: "06",
                Icon: Gem,
                title: "Polimento e Cristalização",
                desc: "Realçamos o brilho e a aparência do seu veículo com polimento técnico e cristalização, removendo marcas, riscos superficiais e protegendo a pintura contra desgastes.",
              },
            ].map((s) => (
              <Reveal key={s.n} className="h-full">
                <a
                  href={`https://wa.me/5519974157565?text=${encodeURIComponent(`Olá! Gostaria de saber mais sobre ${s.title}.`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative block h-full overflow-hidden rounded-xl border border-dark/10 bg-white p-10 transition-all duration-700 ease-out hover:-translate-y-1 hover:border-brand-red/40 hover:shadow-xl"
                >
                  {/* Animated red sweep background */}
                  <div className="absolute inset-0 -translate-y-full bg-gradient-to-br from-dark to-black transition-transform duration-700 ease-out group-hover:translate-y-0" />

                  {/* Big faded number watermark */}
                  <span className="absolute right-6 top-4 font-display text-7xl font-black leading-none text-dark/5 transition-colors duration-700 ease-out group-hover:text-white/10">
                    {s.n}
                  </span>

                  <div className="relative z-10">
                    <div className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-full bg-brand-red/10 text-brand-red transition-all duration-700 ease-out group-hover:scale-105 group-hover:bg-brand-red group-hover:text-white">
                      <s.Icon className="h-7 w-7" />
                    </div>
                    <h3 className="mb-4 font-display text-2xl font-bold uppercase leading-tight text-dark transition-colors duration-700 ease-out group-hover:text-white">
                      {s.title}
                    </h3>
                    <p className="mb-8 text-pretty text-base leading-[1.55] text-neutral-600 transition-colors duration-700 ease-out group-hover:text-neutral-300">
                      {s.desc}
                    </p>

                    <div className="flex items-center justify-between">
                      <div className="h-[2px] w-12 bg-brand-yellow transition-all duration-700 ease-out group-hover:w-20" />
                      <span className="flex items-center gap-2 text-sm font-bold uppercase tracking-wide text-dark opacity-0 transition-all duration-700 ease-out group-hover:text-brand-yellow group-hover:opacity-100">
                        Solicitar
                        <ArrowUpRight className="h-4 w-4 transition-transform duration-700 ease-out group-hover:rotate-45" />
                      </span>
                    </div>
                  </div>
                </a>
              </Reveal>
            ))}
          </div>

        </div>
      </section>

      {/* Quem Somos */}
      <section id="sobre" className="relative overflow-hidden bg-light py-24">



        <div className="container relative mx-auto px-6">
          <div className="mb-16 flex flex-col items-end justify-between gap-4 md:flex-row">
            <div>
              <span className="mb-4 inline-block bg-brand-red px-3 py-1 font-mono text-xs font-bold uppercase tracking-wide text-white">
                Sobre nós
              </span>
              <Reveal>
                <h2 className="font-display text-5xl font-black uppercase leading-none">
                  Quem <span className="text-brand-red">Somos</span>
                </h2>
              </Reveal>
            </div>
            <div className="h-px w-full bg-dark/10 md:w-1/3" />
          </div>

          <div className="grid gap-12 lg:grid-cols-5">
            {/* Image side */}
            <div className="lg:col-span-2">
              <div className="group relative aspect-square overflow-hidden rounded-sm">
                <img
                  src={pintorEstufa}
                  alt="Equipe Dragster trabalhando em cabine de pintura"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  loading="eager"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark/70 via-transparent to-transparent" />
                {/* Floating badge */}
                <div className="absolute bottom-6 left-6 flex items-center gap-3 bg-brand-yellow px-5 py-3 shadow-xl">
                  <span className="font-display text-4xl font-black leading-none text-dark">+30</span>
                  <span className="font-mono text-xs font-bold uppercase leading-tight tracking-wide text-dark">
                    Anos de<br />história
                  </span>
                </div>
              </div>
            </div>

            {/* Text side */}
            <div className="lg:col-span-3">
              <p className="mb-6 font-display text-2xl font-bold leading-tight text-dark">
                Três décadas transformando veículos com <span className="text-brand-red">precisão técnica</span> e paixão artesanal.
              </p>
              <div className="space-y-5 text-base leading-[1.55] text-dark/70">
                <p>
                  A Dragster Reparações Automobilísticas atua há mais de 30 anos no mercado automotivo, oferecendo serviços especializados de funilaria, pintura e recuperação de veículos. Construímos nossa história com base na qualidade, transparência e cuidado em cada reparo realizado.
                </p>
                <p>
                  Trabalhamos com veículos nacionais e importados, atendendo desde pequenos reparos até recuperações completas após colisões. Cada veículo recebe uma avaliação detalhada e atendimento personalizado, preservando suas características originais.
                </p>
              </div>

              {/* Stats grid */}
              <div className="mt-10 grid grid-cols-3 gap-2 border-t border-dark/10 pt-8 md:gap-6">
                {[
                  { end: 30, prefix: "+", suffix: "", label: "Anos de mercado" },
                  { end: 5000, prefix: "+", suffix: "", label: "Veículos restaurados" },
                  { end: 100, prefix: "", suffix: "%", label: "Garantia no serviço" },
                ].map((s) => (
                  <div key={s.label} className="group flex min-w-0 cursor-default flex-col items-center text-center">
                    <div
                      className="overflow-visible whitespace-nowrap font-display text-[clamp(1.5rem,6.5vw,3.75rem)] font-black leading-none tabular-nums md:text-6xl"
                      style={{
                        backgroundImage:
                          "linear-gradient(180deg, #6b6b6b 0%, #8a8a8a 50%, #a8a8a8 100%)",
                        WebkitBackgroundClip: "text",
                        backgroundClip: "text",
                        color: "transparent",
                        WebkitTextStroke: "1px rgba(0,0,0,0.08)",
                        filter: "drop-shadow(0 2px 2px rgba(0,0,0,0.12))",
                      }}
                    >
                      <AnimatedCounter end={s.end} prefix={s.prefix} suffix={s.suffix} />
                    </div>
                    <div className="mt-2 font-mono text-xs font-bold uppercase tracking-wide text-copy-muted-on-light">
                      {s.label}
                    </div>
                  </div>
                ))}
              </div>

            </div>
          </div>
        </div>
      </section>


      {/* Galeria Antes & Depois */}
      <section id="galeria" className="bg-dark py-24 text-white">
        <Reveal className="container mx-auto px-6">
          <div className="mb-8 flex flex-col items-center justify-between gap-4 text-center sm:mb-12 md:flex-row md:items-end md:text-left">
            <div>
              <span className="mb-4 inline-block bg-brand-yellow px-3 py-1 font-mono text-xs font-bold uppercase tracking-wide text-dark">
                Antes & Depois
              </span>
              <h2 className="font-display text-3xl font-black uppercase leading-none sm:text-4xl md:text-5xl">
                Veja a <span className="text-brand-yellow">transformação</span>
              </h2>
              <p className="mt-4 max-w-xl leading-[1.55] text-white/70 max-sm:mx-auto">
                Veja lado a lado o estado original e o resultado final entregue pela nossa equipe.
              </p>
            </div>
            <div className="h-px w-full bg-white/10 md:w-1/3" />
          </div>

          <TransformationCarousel />

          <div className="mt-8 flex justify-center">
            <Link
              to="/preparacao"
              className="inline-flex items-center gap-3 rounded-full bg-brand-yellow px-6 py-3 font-mono text-xs font-bold uppercase tracking-wide text-dark transition-colors hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-yellow"
            >
              Ver todos os trabalhos
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </Reveal>
      </section>

      {/* Testimonials */}
      <section id="depoimentos" className="bg-light py-24">

        <div className="container mx-auto px-6">
          <div className="mb-16 flex flex-col items-end justify-between gap-4 md:flex-row">
            <div>
              <span className="mb-4 inline-block bg-dark px-3 py-1 font-mono text-xs font-bold uppercase tracking-wide text-brand-yellow">
                Avaliações Google ★ 4.9
              </span>
              <Reveal>
                <h2 className="font-display text-5xl font-black uppercase leading-none">
                  Quem confia <span className="text-brand-red">recomenda</span>
                </h2>
              </Reveal>
            </div>
            <div className="h-px w-full bg-dark/10 md:w-1/3" />
          </div>

          <TestimonialsCarousel />
        </div>
      </section>


      {/* Contact / Footer */}

      <footer id="contato" className="bg-dark pb-12 pt-24 text-white">
        <div className="container mx-auto px-6">
          <div className="mb-24 grid grid-cols-1 gap-12 lg:grid-cols-2">
            <div>
              <Reveal>
                <h2 className="mb-8 font-display text-6xl font-black uppercase">
                  Pronto para o <br />
                  <span className="text-brand-yellow">Próximo Nível?</span>
                </h2>
              </Reveal>
              <a
                href="https://wa.me/5519974157565"
                target="_blank"
                rel="noopener noreferrer"
                className="animate-cta-pulse group relative mb-6 inline-flex w-full justify-center overflow-hidden rounded-xl bg-brand-red px-8 py-4 text-sm font-bold uppercase tracking-widest text-white shadow-[0_10px_30px_-10px_rgba(220,38,38,0.6)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_20px_40px_-12px_rgba(220,38,38,0.8)] active:translate-y-0 sm:w-auto"
              >
                <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full" />
                <span className="relative">Chamar no WhatsApp</span>
              </a>
              <p className="mb-8 font-display text-lg font-bold text-brand-yellow sm:text-xl">
                Desde 1994 em Campinas
              </p>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="flex size-10 shrink-0 items-center justify-center bg-brand-red">
                    <span className="font-mono text-xs">TEL</span>
                  </div>
                  <div>
                    <p className="font-mono text-sm uppercase tracking-wide text-copy-muted-on-dark">
                      Ligue Agora
                    </p>
                    <a
                      href="tel:+5519974157565"
                      className="block font-display text-xl font-bold tracking-tight text-white transition-colors hover:text-brand-yellow focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-yellow"
                    >
                      (19) 9 7415-7565
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="flex size-10 shrink-0 items-center justify-center bg-brand-red">
                    <span className="font-mono text-xs">LOC</span>
                  </div>
                  <div>
                    <p className="font-mono text-sm uppercase tracking-wide text-copy-muted-on-dark">
                      Endereço
                    </p>
                    <a
                      href="https://www.google.com/maps/dir/?api=1&destination=Av.%20Dante%20Alighieri%20265%2C%20Jardim%20do%20Lago%2C%20Campinas%20-%20SP"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block font-display text-xl font-bold tracking-tight text-white transition-colors hover:text-brand-yellow focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-yellow"
                    >
                      Av. Dante Alighieri 265, Jardim do Lago — Campinas
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="overflow-hidden border border-white/10">
              <iframe
                src="https://maps.google.com/maps?q=Av.+Dante+Alighieri+265,+Jardim+do+Lago,+Campinas+-+SP,+Brasil&t=&z=16&ie=UTF8&iwloc=&output=embed"
                className="h-[320px] w-full md:h-[360px]"
                width="100%"
                height="360"
                style={{ border: 0, filter: "grayscale(1) invert(0.9)" }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Localização Dragster Funilaria e Pintura"
              />
            </div>
          </div>

          {/* Nosso compromisso */}
          <div className="mb-16 border border-white/10 bg-white/5 p-8 md:p-10">
            <div className="mb-8 flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
              <Reveal>
                <h3 className="font-display text-2xl font-bold uppercase text-white">
                  O que nos diferencia
                </h3>
              </Reveal>
            </div>
            <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
              {[
                {
                  icon: "01",
                  title: "Cuidado como se fosse nosso",
                  desc: "Cada veículo que entra aqui recebe atenção artesanal. Não fazemos massa de correção: fazemos funilaria técnica com alinhamento preciso e pintura que resiste ao tempo.",
                },
                {
                  icon: "02",
                  title: "Orçamento honesto, sem rodeios",
                  desc: "Dizemos o que precisa ser feito — e o que não precisa. Sem pressão, sem surpresas. Você aprova cada etapa antes de qualquer trabalho começar.",
                },
                {
                  icon: "03",
                  title: "Resultado que você sente ao tocar",
                  desc: "Nosso padrão de acabamento é comparado ao de concessionária. Pintura espelhada, funilaria lisa e detalhes que só quem entende de carro percebe.",
                },
              ].map((item) => (
                <div key={item.icon} className="flex flex-col gap-4">
                  <span className="font-mono text-xs text-brand-yellow">{item.icon}</span>
                  <div>
                    <p className="mb-2 font-display text-lg font-bold uppercase leading-tight text-white">
                      {item.title}
                    </p>
                    <p className="text-base leading-[1.55] text-copy-muted-on-dark">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-8 flex flex-col items-start justify-between gap-6 border-t border-white/10 pt-6 md:flex-row md:items-center">
              <div>
                <p className="mb-1 font-mono text-sm uppercase tracking-wide text-white/75">
                  Horário de Funcionamento
                </p>
                <p className="font-display text-base font-bold tracking-normal text-white">
                  Seg — Sex: 8h às 18h &nbsp;&middot;&nbsp; Sáb: 8h às 12h
                </p>
              </div>
              <a
                href="https://wa.me/5519974157565"
                target="_blank"
                rel="noopener noreferrer"
                className="animate-cta-pulse group relative overflow-hidden rounded-xl bg-brand-red px-8 py-4 text-center text-sm font-bold uppercase tracking-widest text-white shadow-[0_10px_30px_-10px_rgba(220,38,38,0.6)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_20px_40px_-12px_rgba(220,38,38,0.8)] active:translate-y-0"
              >
                <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full" />
                <span className="relative">Fale agora</span>
              </a>
            </div>
          </div>

          <div className="flex flex-col items-center justify-between gap-6 border-t border-white/10 pt-12 md:flex-row">
            <div className="flex items-center gap-2">
              <div className="flex h-6 w-6 items-center justify-center bg-brand-red font-display text-xs font-black italic tracking-tighter">
                D
              </div>
              <span className="font-display text-sm font-bold uppercase tracking-tight">
                Dragster
              </span>
            </div>
            {/* Adicione aqui o ícone do Instagram quando o perfil oficial estiver disponível. */}
            <p className="text-center font-mono text-xs tracking-wide text-copy-muted-on-dark sm:text-sm">
              © Dragster Reparações Automobilísticas. Todos os direitos reservados.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

type Testimonial = {
  name: string;
  initials: string;
  year: number;
  rating: number;
  text: string;
};

const TESTIMONIALS: Testimonial[] = [
  {
    name: "Fernando Gomes",
    initials: "FG",
    year: 2023,
    rating: 5,
    text: "O parachoque do meu Civic ficou danificado após um estacionamento apertado. A Dragster fez a recuperação completa, corrigindo trincas e deformações. Acabamento perfeito e muito mais barato que trocar a peça.",
  },
  {
    name: "Ana Paula Rocha",
    initials: "AR",
    year: 2023,
    rating: 5,
    text: "Fiz a pintura automotiva completa do meu Onix e fiquei impressionada. A tonalidade ficou idêntica à original e o brilho é de concessionária. Preparação detalhada e profissionais extremamente capazes.",
  },
  {
    name: "Bruno Carvalho",
    initials: "BC",
    year: 2024,
    rating: 5,
    text: "Meu carro sofreu uma colisão feia na traseira. A equipe fez a recuperação pós-colisão completa: alinhamento, substituição de peças e pintura. Hoje não dá pra ver que teve acidente. Serviço nota 10!",
  },
  {
    name: "Tatiane Lopes",
    initials: "TL",
    year: 2024,
    rating: 5,
    text: "Tenho um BMW importado e tinha dificuldade em achar funilaria de confiança. A Dragster trabalha com nacional e importada igualmente bem. Reparo estrutural impecável com cuidado em cada detalhe.",
  },
  {
    name: "Diego Martins",
    initials: "DM",
    year: 2024,
    rating: 5,
    text: "Levei meu Jetta para micro reparos de pequenos riscos no capô e para-choque. Preservaram a pintura original e o acabamento ficou igual ao de fábrica. Ótimo custo-benefício e rapidez.",
  },
  {
    name: "Carolina Vasconcelos",
    initials: "CV",
    year: 2025,
    rating: 5,
    text: "O polimento e cristalização fizeram meu carro parecer zero km. Removeu marcas e riscos superficiais que me incomodavam há meses. Agora a pintura está protegida e com brilho espelhado.",
  },
  {
    name: "Henrique Moraes",
    initials: "HM",
    year: 2025,
    rating: 5,
    text: "Recuperaram o parachoque e fizeram o retoque de pintura do meu HR-V. Evitaram a substituição da peça, economizando muito. Resultado profissional, acabamento impecável. Recomendo sem hesitar.",
  },
  {
    name: "Isabela Nunes",
    initials: "IN",
    year: 2026,
    rating: 5,
    text: "Após uma colisão lateral, achei que meu Corolla nunca mais seria o mesmo. A recuperação pós-colisão foi completa: funilaria, alinhamento e pintura automotiva. Devolveram meu carro como novo.",
  },
  {
    name: "Ricardo Almeida",
    initials: "RA",
    year: 2026,
    rating: 5,
    text: "Sou cliente há anos e sempre trago meus carros aqui. Do polimento à funilaria de veículos importados, o padrão nunca cai. A equipe domina todas as especialidades com maestria. Parabéns pela excelência!",
  },
];

function TestimonialsCarousel() {
  // Duplicate list to create a seamless infinite loop
  const loop = [...TESTIMONIALS, ...TESTIMONIALS];
  // Duration scales with the number of unique items for a natural pace
  const duration = `${TESTIMONIALS.length * 6}s`;
  const prefersReducedMotion = useReducedMotion() === true;

  return (
    <div
      className="dragster-marquee-container group relative py-2"
      role="region"
      aria-label="Avaliações de clientes"
      aria-roledescription="carrossel"
      tabIndex={prefersReducedMotion ? 0 : undefined}
    >
      <style>{`
        @keyframes dragster-marquee {
          from { transform: translateX(0); }
          to   { transform: translateX(calc(-50% - 12px)); }
        }
        .dragster-marquee-container {
          overflow: hidden;
          mask-image: linear-gradient(to right, transparent, black 2%, black 98%, transparent);
          -webkit-mask-image: linear-gradient(to right, transparent, black 2%, black 98%, transparent);
        }
        .dragster-marquee-track {
          animation: dragster-marquee linear infinite;
          width: max-content;
        }
        @media (prefers-reduced-motion: reduce) {
          .dragster-marquee-container {
            overflow-x: auto;
            overflow-y: hidden;
            touch-action: pan-x;
            mask-image: none;
            -webkit-mask-image: none;
          }
          .dragster-marquee-track { animation: none; }
        }
      `}</style>

      <div
        className="dragster-marquee-track flex gap-6"
        style={{
          animationDuration: duration,
        }}
      >
        {loop.map((t, idx) => (
          <article
            key={`${t.name}-${t.year}-${idx}`}
            className="flex w-[320px] shrink-0 flex-col self-stretch border border-dark/10 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-brand-red hover:shadow-[0_20px_40px_-20px_rgba(0,0,0,0.3)]"
          >
            <div className="mb-3 flex items-center gap-1 text-brand-yellow">
              {Array.from({ length: 5 }).map((_, i) => (
                <svg
                  key={i}
                  viewBox="0 0 20 20"
                  fill={i < t.rating ? "currentColor" : "none"}
                  stroke="currentColor"
                  strokeWidth="1.5"
                  className="size-4"
                >
                  <path d="M10 1.5l2.7 5.5 6 .9-4.3 4.2 1 6L10 15.3 4.6 18.1l1-6L1.3 7.9l6-.9L10 1.5z" />
                </svg>
              ))}
            </div>
            <p className="mb-4 flex-1 text-pretty text-base leading-[1.55] text-dark/80">
              "{t.text}"
            </p>
            <div className="flex items-center gap-3 border-t border-dark/10 pt-4">
              <div className="flex size-9 shrink-0 items-center justify-center bg-brand-red font-display text-sm font-bold text-white">
                {t.initials}
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate font-display text-sm font-bold uppercase tracking-tight">
                  {t.name}
                </p>
                <p className="font-mono text-xs uppercase tracking-wide text-copy-muted-on-light">
                  {t.year}
                </p>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

function Reveal({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const prefersReducedMotion = useReducedMotion();
  const shouldAnimate = prefersReducedMotion !== true;

  return (
    <motion.div
      className={`motion-reduce:!opacity-100 motion-reduce:!transform-none ${className ?? ""}`}
      initial={shouldAnimate ? { opacity: 0, y: 30 } : false}
      whileInView={shouldAnimate ? { opacity: 1, y: 0 } : undefined}
      viewport={{ once: true, amount: 0.2 }}
      transition={shouldAnimate ? { duration: 0.5, ease: "easeOut" } : { duration: 0 }}
    >
      {children}
    </motion.div>
  );
}

function TransformationCarousel() {
  const slides = TRANSFORMATION_CASES.flatMap(({ caption, images }) =>
    images.map((image) => ({ ...image, caption })),
  );
  const [activeSlide, setActiveSlide] = useState(0);
  const touchStartX = useRef<number | null>(null);

  const shiftSlide = (offset: number) => {
    setActiveSlide((current) => (current + offset + slides.length) % slides.length);
  };

  return (
    <div className="mx-auto max-w-4xl">
      <div
        role="region"
        aria-label="Carrossel de antes e depois"
        aria-roledescription="carrossel"
        className="relative aspect-[4/3] touch-pan-y overflow-hidden rounded-xl border border-white/10 bg-neutral-900"
        onTouchStart={(event) => {
          touchStartX.current = event.touches[0]?.clientX ?? null;
        }}
        onTouchEnd={(event) => {
          const startX = touchStartX.current;
          const endX = event.changedTouches[0]?.clientX;
          touchStartX.current = null;
          if (startX === null || endX === undefined) return;

          const distance = startX - endX;
          if (Math.abs(distance) > 40) shiftSlide(distance > 0 ? 1 : -1);
        }}
      >
        <div
          className="absolute inset-0 flex transition-transform duration-500 ease-out motion-reduce:transition-none"
          style={{ transform: `translateX(-${activeSlide * 100}%)` }}
        >
          {slides.map((slide, index) => (
            <figure
              key={slide.src}
              aria-hidden={activeSlide !== index}
              className="relative h-full w-full flex-none"
            >
              <img
                src={slide.src}
                alt={slide.alt}
                draggable={false}
                loading={index === 0 ? "eager" : "lazy"}
                style={{ objectPosition: slide.objectPosition }}
                className="h-full w-full select-none object-cover"
              />
              <figcaption
                className={`absolute left-4 top-4 px-3 py-1 font-mono text-xs font-bold uppercase tracking-wide ${
                  slide.label === "ANTES"
                    ? "bg-brand-red text-white"
                    : "bg-brand-yellow text-dark"
                }`}
              >
                {slide.label}
              </figcaption>
            </figure>
          ))}
        </div>

        <button
          type="button"
          aria-label="Foto anterior"
          onClick={() => shiftSlide(-1)}
          className="absolute left-3 top-1/2 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-dark/70 text-white transition-colors hover:bg-brand-yellow hover:text-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-yellow md:flex"
        >
          <ChevronLeft size={22} />
        </button>
        <button
          type="button"
          aria-label="Próxima foto"
          onClick={() => shiftSlide(1)}
          className="absolute right-3 top-1/2 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-dark/70 text-white transition-colors hover:bg-brand-yellow hover:text-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-yellow md:flex"
        >
          <ChevronRight size={22} />
        </button>

        <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 items-center gap-2">
          {slides.map((slide, index) => (
            <button
              key={slide.src}
              type="button"
              aria-label={`Ver foto ${slide.label.toLowerCase()} do ${slide.caption}`}
              aria-current={activeSlide === index ? "true" : undefined}
              onClick={() => setActiveSlide(index)}
              className={`h-2.5 rounded-full transition-all ${
                activeSlide === index
                  ? "w-7 bg-brand-yellow"
                  : "w-2.5 bg-white/70 hover:bg-white"
              }`}
            />
          ))}
        </div>
      </div>

      <p className="mt-4 text-center font-mono text-xs uppercase tracking-wide text-copy-muted-on-dark">
        {slides[activeSlide].caption}
      </p>
    </div>
  );
}

function BeforeAfterSlider({
  beforeSrc,
  afterSrc,
  caption,
}: {
  beforeSrc: string;
  afterSrc: string;
  caption?: string;
}) {
  const [pos, setPos] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);
  const draggingRef = useRef(false);

  const updateFromClientX = (clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = ((clientX - rect.left) / rect.width) * 100;
    setPos(Math.max(0, Math.min(100, x)));
  };

  useEffect(() => {
    const onMove = (e: MouseEvent | TouchEvent) => {
      if (!draggingRef.current) return;
      const clientX =
        "touches" in e ? e.touches[0]?.clientX : (e as MouseEvent).clientX;
      if (clientX != null) updateFromClientX(clientX);
    };
    const onUp = () => {
      draggingRef.current = false;
    };
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseup", onUp);
    window.addEventListener("touchmove", onMove, { passive: true });
    window.addEventListener("touchend", onUp);
    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseup", onUp);
      window.removeEventListener("touchmove", onMove);
      window.removeEventListener("touchend", onUp);
    };
  }, []);

  return (
    <div>
      <div
        ref={containerRef}
        className="relative mx-auto aspect-[4/3] w-full max-w-4xl overflow-hidden border border-white/10 bg-neutral-900 select-none md:aspect-[16/10]"
        onMouseDown={(e) => {
          draggingRef.current = true;
          updateFromClientX(e.clientX);
        }}
        onTouchStart={(e) => {
          draggingRef.current = true;
          if (e.touches[0]) updateFromClientX(e.touches[0].clientX);
        }}
      >
        {/* After (full) */}
        <img
          src={afterSrc}
          alt="Depois do reparo"
          draggable={false}
          className="absolute inset-0 h-full w-full object-contain"
        />
        {/* Before (clipped) */}
        <div
          className="absolute inset-0 overflow-hidden"
          style={{ width: `${pos}%` }}
        >
          <img
            src={beforeSrc}
            alt="Antes do reparo"
            draggable={false}
            className="h-full w-full object-contain"
          />
        </div>

        {/* Labels */}
        <span className="pointer-events-none absolute left-4 top-4 bg-brand-red px-3 py-1 font-mono text-xs font-bold uppercase tracking-wide text-white">
          Antes
        </span>
        <span className="pointer-events-none absolute right-4 top-4 bg-brand-yellow px-3 py-1 font-mono text-xs font-bold uppercase tracking-wide text-dark">
          Depois
        </span>

        {/* Divider + handle */}
        <div
          className="pointer-events-none absolute inset-y-0 w-0.5 bg-white"
          style={{ left: `${pos}%`, transform: "translateX(-50%)" }}
        >
          <div className="absolute top-1/2 left-1/2 flex size-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white bg-dark text-white shadow-lg">
            <ChevronLeft size={14} />
            <ChevronRight size={14} />
          </div>
        </div>
      </div>

      {caption && (
        <p className="mt-6 text-center font-mono text-xs uppercase tracking-wide text-copy-muted-on-dark">
          {caption}
        </p>
      )}
    </div>
  );
}

