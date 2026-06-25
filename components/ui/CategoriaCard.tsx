import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { gradientStyle } from "@/lib/utils";
import { iconeCategoria } from "@/lib/icons";
import { contarPorCategoria, type Categoria } from "@/lib/data";

export function CategoriaCard({ categoria }: { categoria: Categoria }) {
  const Icone = iconeCategoria[categoria.slug];
  const total = contarPorCategoria(categoria.slug);

  return (
    <Link
      href={`/categorias/${categoria.slug}`}
      className="group relative overflow-hidden rounded-3xl border border-white/10 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-white/25"
      style={gradientStyle(categoria.gradiente)}
    >
      <div className="absolute inset-0 bg-espaco-950/55 transition-colors duration-300 group-hover:bg-espaco-950/35" />
      <div className="relative">
        <div className="flex items-center justify-between">
          <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/15 text-white backdrop-blur-sm">
            <Icone className="h-6 w-6" />
          </span>
          <span className="text-3xl" aria-hidden>
            {categoria.emoji}
          </span>
        </div>
        <h3 className="mt-5 text-xl font-bold text-white">{categoria.nome}</h3>
        <p className="mt-2 text-sm leading-relaxed text-white/75 line-clamp-3">
          {categoria.descricao}
        </p>
        <div className="mt-5 flex items-center justify-between">
          <span className="text-xs font-semibold uppercase tracking-wide text-white/80">
            {total} universos
          </span>
          <ArrowRight className="h-4 w-4 text-white transition-transform group-hover:translate-x-1" />
        </div>
      </div>
    </Link>
  );
}
