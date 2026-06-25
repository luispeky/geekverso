import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { UniversosExplorer } from "@/components/sections/UniversosExplorer";
import { universos, categorias } from "@/lib/data";

export const metadata: Metadata = {
  title: "Universos — GeekVerso",
  description:
    "Explore todos os universos do mundo geek: Marvel, DC, Star Wars, Senhor dos Anéis, animes, games, RPG e muito mais. Filtre por categoria e descubra sua próxima obsessão.",
};

export default function UniversosPage() {
  return (
    <>
      <PageHeader
        sobretitulo="Catálogo completo"
        titulo="Todos os universos geek"
        descricao="Dos quadrinhos clássicos aos fenômenos do streaming, das galáxias distantes às mesas de RPG. Use a busca e os filtros para encontrar o universo perfeito para você."
      />
      <section className="bg-espaco-950 py-16 sm:py-20">
        <div className="container-wide">
          <UniversosExplorer universos={universos} categorias={categorias} />
        </div>
      </section>
    </>
  );
}
