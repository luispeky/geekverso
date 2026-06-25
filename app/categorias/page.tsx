import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { CategoriaCard } from "@/components/ui/CategoriaCard";
import { categorias } from "@/lib/data";

export const metadata: Metadata = {
  title: "Categorias — GeekVerso",
  description:
    "As seis grandes categorias do mundo geek: super-heróis, ficção científica, fantasia, anime & mangá, games e RPG de tabuleiro.",
};

export default function CategoriasPage() {
  return (
    <>
      <PageHeader
        sobretitulo="Por onde começar"
        titulo="As seis faces da cultura geek"
        descricao="Cada categoria é uma porta de entrada para dezenas de universos. Escolha o estilo que mais combina com você e comece a explorar."
      />
      <section className="bg-espaco-950 py-16 sm:py-20">
        <div className="container-wide grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {categorias.map((c) => (
            <CategoriaCard key={c.slug} categoria={c} />
          ))}
        </div>
      </section>
    </>
  );
}
