import type { Metadata } from "next";
import { Compass, Heart, Layers, Sparkles } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { Button } from "@/components/ui/Button";
import { categorias, universos, personagens } from "@/lib/data";

export const metadata: Metadata = {
  title: "Sobre — GeekVerso",
  description:
    "O GeekVerso é o portal que reúne todos os universos da cultura geek num só lugar. Conheça a nossa missão.",
};

const valores = [
  {
    icon: Layers,
    titulo: "Tudo num só lugar",
    texto:
      "Reunimos heróis, sci-fi, fantasia, animes, games e RPG em um catálogo único, organizado e fácil de navegar.",
  },
  {
    icon: Compass,
    titulo: "Um guia para iniciantes",
    texto:
      "Cada universo traz suas obras essenciais e o ponto de partida ideal — perfeito para quem está chegando agora.",
  },
  {
    icon: Sparkles,
    titulo: "Curadoria com carinho",
    texto:
      "Curiosidades, contexto histórico e os personagens que importam. Conteúdo feito por quem realmente ama o assunto.",
  },
  {
    icon: Heart,
    titulo: "Por nerds, para nerds",
    texto:
      "Sem julgamentos, sem 'gatekeeping'. Aqui todo fã é bem-vindo, do casual ao colecionador hardcore.",
  },
];

export default function SobrePage() {
  return (
    <>
      <PageHeader
        sobretitulo="Sobre o portal"
        titulo="O multiverso geek num só endereço"
        descricao="O GeekVerso nasceu de uma ideia simples: e se existisse um lugar que reunisse, de forma bonita e organizada, todos os grandes universos da cultura pop? Este é esse lugar."
      />

      <section className="bg-espaco-950 py-16 sm:py-20">
        <div className="container-wide grid gap-12 lg:grid-cols-2">
          <div>
            <SectionTitle
              sobretitulo="Nossa missão"
              titulo="Celebrar tudo o que faz a cultura geek incrível"
            />
            <div className="mt-6 space-y-4 text-base leading-relaxed text-plasma-100/75">
              <p>
                Vivemos a era de ouro da cultura geek. O que antes era nicho hoje
                domina o cinema, a TV, a música e a tecnologia. Mas com tanta
                coisa acontecendo, ficou difícil saber por onde começar.
              </p>
              <p>
                O GeekVerso existe para ser o seu mapa. Aqui você encontra os
                maiores universos da Marvel a One Piece, de Star Wars a Zelda,
                cada um com seu contexto, suas obras-chave e suas curiosidades.
              </p>
              <p>
                Não importa se você é fã de carteirinha ou está dando os
                primeiros passos: tem sempre um novo mundo esperando para ser
                descoberto.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-5">
            {[
              { v: `${universos.length}+`, l: "Universos" },
              { v: `${categorias.length}`, l: "Categorias" },
              { v: `${personagens.length}+`, l: "Personagens" },
              { v: "∞", l: "Histórias" },
            ].map((s) => (
              <div
                key={s.l}
                className="card-vidro flex flex-col items-center justify-center p-8 text-center"
              >
                <p className="text-4xl font-extrabold text-magenta-300">{s.v}</p>
                <p className="mt-2 text-sm text-plasma-100/60">{s.l}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-nebulosa py-16 sm:py-20">
        <div className="container-wide">
          <SectionTitle
            centralizado
            sobretitulo="No que acreditamos"
            titulo="Os valores do GeekVerso"
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {valores.map((v) => (
              <div key={v.titulo} className="card-vidro p-6">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-plasma-500 to-magenta-500 text-white">
                  <v.icon className="h-6 w-6" />
                </span>
                <h3 className="mt-4 text-lg font-bold text-white">{v.titulo}</h3>
                <p className="mt-2 text-sm leading-relaxed text-plasma-100/70">
                  {v.texto}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden py-20">
        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-plasma-700 via-magenta-700 to-ciano-800" />
        <div className="container-wide text-center">
          <h2 className="mx-auto max-w-2xl text-3xl font-extrabold text-white sm:text-4xl">
            Pronto para encontrar seu universo?
          </h2>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Button
              href="/universos"
              className="bg-white text-plasma-800 hover:bg-plasma-50"
            >
              Explorar universos
            </Button>
            <Button href="/contato" variant="secondary">
              Fale com a gente
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
