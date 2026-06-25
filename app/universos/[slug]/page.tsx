import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Calendar, PenLine, Sparkles, Star } from "lucide-react";
import { Visual } from "@/components/ui/Visual";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { UniversoCard } from "@/components/ui/UniversoCard";
import { gradientStyle } from "@/lib/utils";
import { iconeCategoria } from "@/lib/icons";
import {
  universos,
  getUniverso,
  getCategoria,
  universosPorCategoria,
} from "@/lib/data";

export function generateStaticParams() {
  return universos.map((u) => ({ slug: u.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const universo = getUniverso(slug);
  if (!universo) return { title: "Universo não encontrado — GeekVerso" };
  return {
    title: `${universo.nome} — GeekVerso`,
    description: universo.resumo,
  };
}

export default async function UniversoPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const universo = getUniverso(slug);
  if (!universo) notFound();

  const categoria = getCategoria(universo.categoria);
  const Icone = categoria ? iconeCategoria[categoria.slug] : Sparkles;
  const relacionados = universosPorCategoria(universo.categoria)
    .filter((u) => u.slug !== universo.slug)
    .slice(0, 3);

  return (
    <>
      {/* Hero do universo */}
      <section className="relative overflow-hidden pb-14 pt-28 sm:pt-36">
        <div
          className="absolute inset-0 -z-20 opacity-40"
          style={gradientStyle(universo.gradiente)}
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-espaco-950/70 via-espaco-950/85 to-espaco-950" />
        <div className="absolute inset-0 -z-10 bg-grade opacity-40" />

        <div className="container-wide">
          <Link
            href="/universos"
            className="inline-flex items-center gap-2 text-sm text-plasma-100/70 transition-colors hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" />
            Voltar para universos
          </Link>

          <div className="mt-8 grid items-center gap-10 lg:grid-cols-[1.4fr_1fr]">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                {categoria && (
                  <Link href={`/categorias/${categoria.slug}`}>
                    <Badge className="hover:border-white/30">
                      <Icone className="h-3.5 w-3.5" />
                      {categoria.nome}
                    </Badge>
                  </Link>
                )}
                <Badge>
                  <Star className="h-3.5 w-3.5 text-ouro-300" />
                  {universo.popularidade}/100 popularidade
                </Badge>
              </div>

              <h1 className="mt-5 text-4xl font-extrabold leading-tight text-white sm:text-5xl lg:text-6xl">
                {universo.nome}
              </h1>
              <p className="mt-4 max-w-xl text-lg italic text-magenta-200">
                “{universo.tagline}”
              </p>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-plasma-100/80">
                {universo.descricao}
              </p>

              <div className="mt-7 flex flex-wrap gap-2">
                {universo.midias.map((m) => (
                  <span
                    key={m}
                    className="rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-white"
                  >
                    {m}
                  </span>
                ))}
              </div>
            </div>

            <Visual
              gradiente={universo.gradiente}
              emoji={universo.emoji}
              className="aspect-square w-full rounded-[2rem] border border-white/10 shadow-2xl shadow-black/40"
              emojiClassName="text-[8rem] sm:text-[10rem] animate-float"
            />
          </div>
        </div>
      </section>

      {/* Ficha técnica */}
      <section className="border-y border-white/10 bg-espaco-950">
        <div className="container-wide grid gap-6 py-10 sm:grid-cols-3">
          <div className="flex items-start gap-3">
            <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-white/5 text-magenta-300">
              <Calendar className="h-5 w-5" />
            </span>
            <div>
              <p className="text-xs uppercase tracking-wide text-plasma-100/50">
                Origem
              </p>
              <p className="text-sm font-semibold text-white">{universo.origem}</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-white/5 text-magenta-300">
              <PenLine className="h-5 w-5" />
            </span>
            <div>
              <p className="text-xs uppercase tracking-wide text-plasma-100/50">
                Criação
              </p>
              <p className="text-sm font-semibold text-white">{universo.criador}</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-white/5 text-magenta-300">
              {categoria?.emoji ? (
                <span className="text-lg">{categoria.emoji}</span>
              ) : (
                <Sparkles className="h-5 w-5" />
              )}
            </span>
            <div>
              <p className="text-xs uppercase tracking-wide text-plasma-100/50">
                Categoria
              </p>
              <p className="text-sm font-semibold text-white">{categoria?.nome}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Conteúdo */}
      <section className="bg-nebulosa py-16 sm:py-20">
        <div className="container-wide grid gap-12 lg:grid-cols-[1.5fr_1fr]">
          {/* Coluna principal */}
          <div className="space-y-12">
            {/* Personagens */}
            <div>
              <h2 className="text-2xl font-bold text-white">
                Personagens marcantes
              </h2>
              <div className="mt-5 flex flex-wrap gap-2.5">
                {universo.personagens.map((p) => (
                  <span
                    key={p}
                    className="rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-2 text-sm font-medium text-plasma-50"
                  >
                    {p}
                  </span>
                ))}
              </div>
            </div>

            {/* Obras essenciais */}
            <div>
              <h2 className="text-2xl font-bold text-white">Obras essenciais</h2>
              <p className="mt-2 text-sm text-plasma-100/60">
                Bons pontos de partida para mergulhar nesse universo.
              </p>
              <div className="mt-5 space-y-3">
                {universo.obras.map((o) => (
                  <div
                    key={o.titulo}
                    className="flex items-center justify-between gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-4"
                  >
                    <div>
                      <p className="font-semibold text-white">{o.titulo}</p>
                      <p className="text-xs text-plasma-100/55">{o.tipo}</p>
                    </div>
                    <span className="rounded-full bg-white/5 px-3 py-1 text-sm font-medium text-magenta-300">
                      {o.ano}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar — curiosidades */}
          <aside>
            <div className="card-vidro sticky top-24 p-6">
              <div className="flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-magenta-300" />
                <h2 className="text-lg font-bold text-white">Você sabia?</h2>
              </div>
              <ul className="mt-5 space-y-4">
                {universo.curiosidades.map((c, i) => (
                  <li key={i} className="flex gap-3">
                    <span className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-plasma-500 to-magenta-500 text-xs font-bold text-white">
                      {i + 1}
                    </span>
                    <p className="text-sm leading-relaxed text-plasma-100/75">{c}</p>
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-wrap gap-1.5 border-t border-white/10 pt-5">
                {universo.tags.map((t) => (
                  <span
                    key={t}
                    className="rounded-full bg-white/5 px-2.5 py-1 text-[11px] text-plasma-100/60"
                  >
                    #{t}
                  </span>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* Relacionados */}
      {relacionados.length > 0 && (
        <section className="bg-espaco-950 py-16 sm:py-20">
          <div className="container-wide">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div>
                <p className="mb-2 text-sm font-semibold uppercase tracking-[0.2em] text-magenta-300">
                  Continue explorando
                </p>
                <h2 className="text-2xl font-bold text-white sm:text-3xl">
                  Mais de {categoria?.nome}
                </h2>
              </div>
              {categoria && (
                <Button href={`/categorias/${categoria.slug}`} variant="secondary">
                  Ver categoria
                  <ArrowRight className="h-4 w-4" />
                </Button>
              )}
            </div>
            <div className="mt-10 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
              {relacionados.map((u) => (
                <UniversoCard key={u.slug} universo={u} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
