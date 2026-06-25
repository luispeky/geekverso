import Link from "next/link";
import { ArrowRight, Flame, Library, Users, Zap } from "lucide-react";
import { Hero } from "@/components/sections/Hero";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { Button } from "@/components/ui/Button";
import { UniversoCard } from "@/components/ui/UniversoCard";
import { CategoriaCard } from "@/components/ui/CategoriaCard";
import { PersonagemCard } from "@/components/ui/PersonagemCard";
import {
  universos,
  categorias,
  personagens,
  numeros,
} from "@/lib/data";

const diferenciais = [
  {
    icon: Library,
    titulo: "Catálogo completo",
    texto:
      "Dezenas de universos organizados em seis grandes categorias — dos quadrinhos clássicos aos fenômenos do streaming.",
  },
  {
    icon: Flame,
    titulo: "Os maiores ícones",
    texto:
      "Marvel, DC, Star Wars, Senhor dos Anéis, One Piece, Zelda, D&D e muito mais, com curiosidades e obras essenciais.",
  },
  {
    icon: Users,
    titulo: "Personagens lendários",
    texto:
      "Conheça heróis, vilões, anti-heróis e mentores que definiram gerações inteiras de fãs ao redor do mundo.",
  },
  {
    icon: Zap,
    titulo: "Por onde começar",
    texto:
      "Cada universo traz suas obras-chave e o ponto de partida ideal para quem quer entrar de cabeça na franquia.",
  },
];

export default function HomePage() {
  const destaques = universos.filter((u) => u.destaque);
  const populares = [...universos]
    .sort((a, b) => b.popularidade - a.popularidade)
    .slice(0, 8);

  return (
    <>
      <Hero />

      {/* Números */}
      <section className="border-y border-white/10 bg-espaco-950">
        <div className="container-wide grid grid-cols-2 gap-8 py-12 md:grid-cols-4">
          {numeros.map((n) => (
            <div key={n.rotulo} className="text-center">
              <p className="text-3xl font-extrabold text-magenta-300 sm:text-4xl">
                {n.valor}
              </p>
              <p className="mt-1 text-sm text-plasma-100/60">{n.rotulo}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Categorias */}
      <section className="bg-nebulosa py-20 sm:py-28">
        <div className="container-wide">
          <SectionTitle
            centralizado
            sobretitulo="Explore por categoria"
            titulo="Seis mundos, infinitas histórias"
            descricao="A cultura geek é vasta. Organizamos tudo em seis grandes universos temáticos para você encontrar exatamente o que ama."
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {categorias.map((c) => (
              <CategoriaCard key={c.slug} categoria={c} />
            ))}
          </div>
        </div>
      </section>

      {/* Universos em destaque */}
      <section className="bg-espaco-950 py-20 sm:py-28">
        <div className="container-wide">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionTitle
              sobretitulo="Os imperdíveis"
              titulo="Universos em destaque"
              descricao="As franquias que todo geek precisa conhecer — clássicos atemporais e fenômenos da atualidade."
            />
            <Button href="/universos" variant="secondary">
              Ver todos os universos
              <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
          <div className="mt-12 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {destaques.map((u) => (
              <UniversoCard key={u.slug} universo={u} />
            ))}
          </div>
        </div>
      </section>

      {/* Diferenciais */}
      <section className="bg-nebulosa py-20 sm:py-24">
        <div className="container-wide">
          <SectionTitle
            centralizado
            sobretitulo="Por que o GeekVerso"
            titulo="O guia definitivo da cultura pop"
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {diferenciais.map((d) => (
              <div
                key={d.titulo}
                className="card-vidro p-6 transition-colors hover:border-white/25"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-plasma-500 to-magenta-500 text-white">
                  <d.icon className="h-6 w-6" />
                </span>
                <h3 className="mt-4 text-lg font-bold text-white">{d.titulo}</h3>
                <p className="mt-2 text-sm leading-relaxed text-plasma-100/70">
                  {d.texto}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mais populares */}
      <section className="bg-espaco-950 py-20 sm:py-28">
        <div className="container-wide">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionTitle
              sobretitulo="No topo do ranking"
              titulo="Os mais populares de todos"
              descricao="Da galáxia de Star Wars ao mar de One Piece — os universos que mais movimentam a comunidade geek."
            />
            <Button href="/universos" variant="ghost">
              Explorar tudo
              <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
          <div className="mt-12 grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
            {populares.map((u) => (
              <UniversoCard key={u.slug} universo={u} />
            ))}
          </div>
        </div>
      </section>

      {/* Personagens */}
      <section className="relative overflow-hidden bg-nebulosa py-20 sm:py-28">
        <div className="absolute -right-20 top-10 h-72 w-72 rounded-full bg-magenta-600/15 blur-3xl" />
        <div className="container-wide relative">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionTitle
              sobretitulo="Lendas da cultura pop"
              titulo="Personagens que marcaram época"
              descricao="Heróis, vilões e anti-heróis que se tornaram ícones muito além de suas histórias de origem."
            />
            <Button href="/personagens" variant="secondary">
              Galeria completa
              <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
          <div className="mt-12 grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
            {personagens.slice(0, 8).map((p) => (
              <PersonagemCard key={p.nome} personagem={p} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA final */}
      <section className="relative overflow-hidden py-24">
        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-plasma-700 via-magenta-700 to-ciano-800" />
        <div className="absolute inset-0 -z-10 opacity-30 [background-image:radial-gradient(circle,rgba(255,255,255,0.5)_1px,transparent_1px)] [background-size:24px_24px]" />
        <div className="container-wide text-center">
          <h2 className="mx-auto max-w-3xl text-3xl font-extrabold leading-tight text-white sm:text-4xl lg:text-5xl">
            Qual é o seu universo?
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-lg text-white/85">
            Da capa do herói ao sabre de luz, do grimório à mesa de RPG: tem um
            mundo geek esperando por você. Comece a explorar agora.
          </p>
          <div className="mt-9 flex flex-wrap justify-center gap-4">
            <Button
              href="/universos"
              className="bg-white text-plasma-800 hover:bg-plasma-50 hover:text-plasma-900"
            >
              Explorar universos
            </Button>
            <Button href="/categorias" variant="secondary">
              Ver categorias
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
