import { Sparkles, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";

const orbes = ["🦸", "🚀", "🐉", "🌸", "🎮", "🎲", "⚔️", "🃏"];

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-28 sm:pt-36">
      {/* fundo */}
      <div className="absolute inset-0 -z-20 bg-nebulosa" />
      <div className="absolute inset-0 -z-10 bg-grade opacity-70" />
      <div className="absolute left-1/2 top-0 -z-10 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-plasma-600/20 blur-3xl animate-pulse-glow" />
      <div className="absolute right-10 top-40 -z-10 h-72 w-72 rounded-full bg-magenta-600/15 blur-3xl" />
      <div className="absolute left-0 top-60 -z-10 h-72 w-72 rounded-full bg-ciano-600/15 blur-3xl" />

      <div className="container-wide pb-20 sm:pb-28">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-sm font-medium text-plasma-100/90 backdrop-blur-sm">
            <Sparkles className="h-4 w-4 text-magenta-300" />
            Todos os universos geek num só lugar
          </span>

          <h1 className="mt-7 text-4xl font-extrabold leading-[1.05] tracking-tight text-white sm:text-6xl lg:text-7xl">
            O multiverso
            <br />
            <span className="texto-degrade">do mundo geek</span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-plasma-100/75 sm:text-xl">
            Heróis e vilões, galáxias distantes, reinos mágicos, animes
            lendários, games épicos e mesas de RPG. Explore as franquias que
            moldaram a cultura pop — tudo reunido no GeekVerso.
          </p>

          <div className="mt-9 flex flex-wrap justify-center gap-4">
            <Button href="/universos">
              Explorar universos
              <ArrowRight className="h-4 w-4" />
            </Button>
            <Button href="/categorias" variant="secondary">
              Ver categorias
            </Button>
          </div>
        </div>

        {/* órbita de emojis */}
        <div className="mt-16 flex flex-wrap items-center justify-center gap-3 sm:gap-5">
          {orbes.map((e, i) => (
            <span
              key={i}
              className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.04] text-3xl backdrop-blur-sm transition-transform hover:scale-110 sm:h-16 sm:w-16 sm:text-4xl"
              style={{ animation: `float 6s ease-in-out ${i * 0.4}s infinite` }}
            >
              {e}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
