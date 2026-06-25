import Link from "next/link";
import { Visual } from "./Visual";
import { getUniverso, type Personagem } from "@/lib/data";

const corPapel: Record<Personagem["papel"], string> = {
  "Herói": "text-ciano-300",
  "Vilão": "text-red-400",
  "Anti-herói": "text-ouro-300",
  Mentor: "text-plasma-300",
  Lenda: "text-magenta-300",
};

export function PersonagemCard({ personagem }: { personagem: Personagem }) {
  const universo = getUniverso(personagem.universo);

  return (
    <Link
      href={universo ? `/universos/${universo.slug}` : "/personagens"}
      className="group flex flex-col overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] transition-all duration-300 hover:-translate-y-1 hover:border-white/25"
    >
      <Visual
        gradiente={personagem.gradiente}
        emoji={personagem.emoji}
        className="h-40 w-full"
        emojiClassName="text-6xl transition-transform duration-500 group-hover:scale-110"
      />
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-base font-bold text-white">{personagem.nome}</h3>
          <span className={`text-xs font-semibold ${corPapel[personagem.papel]}`}>
            {personagem.papel}
          </span>
        </div>
        {universo && (
          <p className="mt-0.5 text-xs text-plasma-100/50">{universo.nome}</p>
        )}
        <p className="mt-3 flex-1 text-sm leading-relaxed text-plasma-100/65 line-clamp-3">
          {personagem.descricao}
        </p>
      </div>
    </Link>
  );
}
