import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Visual } from "./Visual";
import { getCategoria, type Universo } from "@/lib/data";

export function UniversoCard({ universo }: { universo: Universo }) {
  const categoria = getCategoria(universo.categoria);

  return (
    <Link
      href={`/universos/${universo.slug}`}
      className="group flex flex-col overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] transition-all duration-300 hover:-translate-y-1 hover:border-white/25 hover:shadow-2xl hover:shadow-plasma-900/30"
    >
      <Visual
        gradiente={universo.gradiente}
        emoji={universo.emoji}
        className="h-44 w-full"
        emojiClassName="text-6xl transition-transform duration-500 group-hover:scale-110"
      >
        <span className="absolute left-4 top-4 rounded-full bg-black/30 px-3 py-1 text-xs font-semibold text-white backdrop-blur-sm">
          {categoria?.emoji} {categoria?.curto}
        </span>
        <span className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full bg-white/15 text-white opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100">
          <ArrowUpRight className="h-4 w-4" />
        </span>
      </Visual>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-lg font-bold text-white">{universo.nome}</h3>
        <p className="mt-0.5 text-xs font-medium text-magenta-300">
          {universo.origem}
        </p>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-plasma-100/65 line-clamp-3">
          {universo.resumo}
        </p>
        <div className="mt-4 flex flex-wrap gap-1.5">
          {universo.midias.slice(0, 3).map((m) => (
            <span
              key={m}
              className="rounded-full bg-white/5 px-2.5 py-1 text-[11px] text-plasma-100/60"
            >
              {m}
            </span>
          ))}
        </div>
      </div>
    </Link>
  );
}
