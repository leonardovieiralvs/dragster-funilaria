import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import pintorEstufa from "@/assets/pintor-estufa.jpg";

export const Route = createFileRoute("/preparacao")({
  head: () => ({
    meta: [
      { title: "Antes e Depois — Dragster Reparações" },
      {
        name: "description",
        content:
          "Veja os resultados Antes & Depois dos serviços de funilaria e pintura da Dragster: do reparo à pintura em cabine.",
      },
      { property: "og:title", content: "Antes & Depois — Dragster" },
      {
        property: "og:description",
        content:
          "Resultados reais de funilaria e pintura: confira as transformações Antes & Depois.",
      },
    ],
  }),
  component: Preparacao,
});

type Pair = {
  title: string;
  desc: string;
  antes: { src: string; alt: string };
  depois: { src: string; alt: string };
};

const PAIRS: Pair[] = [
  {
    title: "VW Polo · Reparo de para-choque",
    desc: "Para-choque dianteiro com trincas e desgaste recuperado e repintado, devolvendo o acabamento original de fábrica.",
    antes: {
      src: "/images/polo-antes-frente.jpeg",
      alt: "Frente do VW Polo branco com para-choque danificado antes do reparo",
    },
    depois: {
      src: "/images/polo-depois-frente.jpeg",
      alt: "Frente do VW Polo branco após o reparo e pintura, com acabamento original",
    },
  },
  {
    title: "CITROËN C3 · PINTURA E POLIMENTO",
    desc: "Resultado final após polimento: brilho profundo e uniforme em toda a carroceria.",
    antes: {
      src: "/images/c3-pintando.jpeg",
      alt: "Aplicação de tinta preta no Citroën C3 dentro da cabine",
    },
    depois: {
      src: "/images/c3-pintado-2.jpeg",
      alt: "Citroën C3 finalizado em vista lateral traseira, com acabamento brilhante",
    },
  },
  {
    title: "RENAULT KWID · PINTURA",
    desc: "Execução de funilaria na tampa traseira, com eliminação dos amassados, preparação completa da peça e pintura, restaurando sua estética e acabamento original.",
    antes: {
      src: "/images/kwid-pintura.jpeg",
      alt: "Pintor aplicando tinta na traseira do Renault Kwid dentro da cabine",
    },
    depois: {
      src: "/images/kwid-pintado.jpeg",
      alt: "Detalhe do acabamento brilhante do Renault Kwid após a pintura",
    },
  },
  {
    title: "VW GOLF TSI · FUNILARIA E PINTURA",
    desc: "Reparo completo da dianteira com substituição de peças originais, pintura e acabamento profissional, mantendo o padrão de fábrica e valorizando o veículo.",
    antes: {
      src: "/images/golf-antes.jpeg",
      alt: "Frente do VW Golf TSI branco com amassados e para-choque danificado antes do reparo",
    },
    depois: {
      src: "/images/golf-depois.jpeg",
      alt: "Frente do VW Golf TSI branco após funilaria e pintura, com acabamento original recuperado",
    },
  },
];

function Preparacao() {
  return (
    <div className="min-h-screen bg-dark text-white font-body">
      <nav className="sticky top-0 z-50 flex items-center justify-between border-b border-white/10 bg-dark/95 backdrop-blur px-6 py-4">
        <Link to="/" className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center bg-brand-red font-display text-xl font-black italic tracking-tighter">
            D
          </div>
          <span className="font-display text-lg font-bold uppercase tracking-tight">Dragster</span>
        </Link>
        <Link
          to="/"
          className="flex items-center gap-2 font-mono text-xs uppercase tracking-wide text-white/70 transition-colors hover:text-brand-yellow"
        >
          <ArrowLeft size={14} /> Voltar
        </Link>
      </nav>

      {/* Hero */}
      <section className="relative overflow-hidden border-b border-white/10">
        <img
          src={pintorEstufa}
          alt="Pintor automotivo aplicando tinta em veículo dentro de cabine de pintura"
          className="absolute inset-0 h-full w-full object-cover opacity-40"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-dark via-dark/80 to-dark/40" />
        <div className="container relative z-10 mx-auto px-6 py-24 md:py-32">
          <span className="mb-6 inline-block bg-brand-yellow px-3 py-1 font-mono text-xs font-bold uppercase tracking-wide text-dark">
            Antes & Depois
          </span>
          <h1 className="max-w-3xl font-display text-4xl font-black uppercase leading-[0.95] sm:text-5xl md:text-7xl break-words hyphens-auto">
            Transformações <span className="text-brand-yellow">reais</span>
          </h1>
          <p className="mt-6 max-w-xl text-base leading-[1.55] text-white/70 sm:text-lg">
            Veja lado a lado o estado original e o resultado final entregue pela nossa equipe.
          </p>
        </div>
      </section>

      {/* Pairs */}
      <section className="container mx-auto px-6 py-24">
        <div className="space-y-20">
          {PAIRS.map((p) => (
            <article key={p.title} className="space-y-8">
              <header className="max-w-3xl">
                <h2 className="font-display text-3xl font-bold uppercase leading-tight md:text-4xl">
                  {p.title}
                </h2>
                <p className="mt-3 text-base leading-[1.55] text-white/70">{p.desc}</p>
              </header>

              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                {[
                  { label: "Antes", img: p.antes, badgeClass: "bg-brand-red text-white" },
                  { label: "Depois", img: p.depois, badgeClass: "bg-brand-yellow text-dark" },
                ].map(({ label, img, badgeClass }) => (
                  <figure
                    key={label}
                    className="relative overflow-hidden rounded-xl border border-white/10 bg-neutral-950"
                  >
                    <div className="flex aspect-[4/3] items-center justify-center sm:aspect-[4/5]">
                      <img
                        src={img.src}
                        alt={img.alt}
                        className="max-h-full max-w-full object-contain"
                        loading="lazy"
                      />
                    </div>
                    <figcaption
                      className={`absolute left-4 top-4 ${badgeClass} px-3 py-1 font-mono text-xs font-bold uppercase tracking-wide`}
                    >
                      {label}
                    </figcaption>
                  </figure>
                ))}
              </div>
            </article>
          ))}
        </div>

        <div className="mt-24 text-center">
          <a
            href="https://wa.me/5519974157565"
            target="_blank"
            rel="noopener noreferrer"
            className="animate-cta-pulse inline-block rounded-xl bg-brand-red px-8 py-4 text-sm font-bold uppercase tracking-widest text-white shadow-[0_10px_30px_-10px_rgba(220,38,38,0.6)] transition-all hover:-translate-y-0.5 hover:shadow-[0_20px_40px_-12px_rgba(220,38,38,0.8)]"
          >
            Solicite um orçamento
          </a>
        </div>
      </section>
    </div>
  );
}
