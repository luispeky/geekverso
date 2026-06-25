"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { UniversoCard } from "@/components/ui/UniversoCard";
import { cn } from "@/lib/utils";
import type { Categoria, CategoriaSlug, Universo } from "@/lib/data";

type Filtro = "todos" | CategoriaSlug;

export function UniversosExplorer({
  universos,
  categorias,
}: {
  universos: Universo[];
  categorias: Categoria[];
}) {
  const [filtro, setFiltro] = useState<Filtro>("todos");
  const [busca, setBusca] = useState("");

  const filtrados = useMemo(() => {
    const termo = busca.trim().toLowerCase();
    return universos.filter((u) => {
      const okCategoria = filtro === "todos" || u.categoria === filtro;
      const okBusca =
        termo === "" ||
        u.nome.toLowerCase().includes(termo) ||
        u.resumo.toLowerCase().includes(termo) ||
        u.tags.some((t) => t.toLowerCase().includes(termo)) ||
        u.personagens.some((p) => p.toLowerCase().includes(termo));
      return okCategoria && okBusca;
    });
  }, [universos, filtro, busca]);

  const chips: { slug: Filtro; label: string; emoji?: string }[] = [
    { slug: "todos", label: "Todos" },
    ...categorias.map((c) => ({
      slug: c.slug as Filtro,
      label: c.curto,
      emoji: c.emoji,
    })),
  ];

  return (
    <div>
      {/* Busca */}
      <div className="relative mx-auto max-w-xl">
        <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-plasma-100/40" />
        <input
          value={busca}
          onChange={(e) => setBusca(e.target.value)}
          placeholder="Buscar universo, personagem ou tema..."
          className="w-full rounded-full border border-white/10 bg-white/5 py-3 pl-12 pr-5 text-sm text-white placeholder:text-plasma-100/40 outline-none transition-colors focus:border-magenta-400/60 focus:bg-white/10"
        />
      </div>

      {/* Filtros */}
      <div className="mt-7 flex flex-wrap justify-center gap-2.5">
        {chips.map((c) => (
          <button
            key={c.slug}
            onClick={() => setFiltro(c.slug)}
            className={cn(
              "rounded-full border px-4 py-2 text-sm font-medium transition-colors",
              filtro === c.slug
                ? "border-magenta-400/60 bg-magenta-500/20 text-white"
                : "border-white/10 bg-white/[0.03] text-plasma-100/70 hover:border-white/25 hover:text-white",
            )}
          >
            {c.emoji ? `${c.emoji} ` : ""}
            {c.label}
          </button>
        ))}
      </div>

      {/* Resultado */}
      <p className="mt-8 text-center text-sm text-plasma-100/50">
        {filtrados.length}{" "}
        {filtrados.length === 1 ? "universo encontrado" : "universos encontrados"}
      </p>

      {filtrados.length > 0 ? (
        <div className="mt-6 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {filtrados.map((u) => (
            <UniversoCard key={u.slug} universo={u} />
          ))}
        </div>
      ) : (
        <div className="mt-10 rounded-3xl border border-white/10 bg-white/[0.03] p-12 text-center">
          <p className="text-4xl">🔍</p>
          <p className="mt-4 text-lg font-semibold text-white">
            Nenhum universo encontrado
          </p>
          <p className="mt-2 text-sm text-plasma-100/60">
            Tente outra busca ou troque o filtro de categoria.
          </p>
        </div>
      )}
    </div>
  );
}
