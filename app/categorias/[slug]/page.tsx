import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { UniversoCard } from "@/components/ui/UniversoCard";
import { iconeCategoria } from "@/lib/icons";
import { gradientStyle } from "@/lib/utils";
import {
  categorias,
  getCategoria,
  universosPorCategoria,
  type CategoriaSlug,
} from "@/lib/data";

export function generateStaticParams() {
  return categorias.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const categoria = getCategoria(slug as CategoriaSlug);
  if (!categoria) return { title: "Categoria não encontrada — GeekVerso" };
  return {
    title: `${categoria.nome} — GeekVerso`,
    description: categoria.descricao,
  };
}

export default async function CategoriaPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const categoria = getCategoria(slug as CategoriaSlug);
  if (!categoria) notFound();

  const Icone = iconeCategoria[categoria.slug];
  const lista = [...universosPorCategoria(categoria.slug)].sort(
    (a, b) => b.popularidade - a.popularidade,
  );

  return (
    <>
      <section className="relative overflow-hidden pb-14 pt-28 sm:pt-36">
        <div
          className="absolute inset-0 -z-20 opacity-45"
          style={gradientStyle(categoria.gradiente)}
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-espaco-950/65 via-espaco-950/85 to-espaco-950" />
        <div className="absolute inset-0 -z-10 bg-grade opacity-40" />

        <div className="container-wide">
          <Link
            href="/categorias"
            className="inline-flex items-center gap-2 text-sm text-plasma-100/70 transition-colors hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" />
            Todas as categorias
          </Link>

          <div className="mt-8 flex items-start gap-5">
            <span className="flex h-16 w-16 flex-shrink-0 items-center justify-center rounded-2xl bg-white/10 text-white backdrop-blur-sm">
              <Icone className="h-8 w-8" />
            </span>
            <div>
              <h1 className="text-4xl font-extrabold leading-tight text-white sm:text-5xl">
                {categoria.nome}
              </h1>
              <p className="mt-4 max-w-2xl text-lg leading-relaxed text-plasma-100/80">
                {categoria.descricao}
              </p>
              <p className="mt-4 text-sm font-semibold text-magenta-300">
                {lista.length} universos nesta categoria
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-espaco-950 py-16 sm:py-20">
        <div className="container-wide grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {lista.map((u) => (
            <UniversoCard key={u.slug} universo={u} />
          ))}
        </div>
      </section>
    </>
  );
}
