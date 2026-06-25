import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { PersonagemCard } from "@/components/ui/PersonagemCard";
import { personagens } from "@/lib/data";

export const metadata: Metadata = {
  title: "Personagens — GeekVerso",
  description:
    "A galeria de personagens lendários do mundo geek: heróis, vilões, anti-heróis e mentores que marcaram a cultura pop.",
};

const papeis = ["Herói", "Anti-herói", "Vilão", "Mentor"] as const;

export default function PersonagensPage() {
  return (
    <>
      <PageHeader
        sobretitulo="Galeria de lendas"
        titulo="Os personagens que marcaram gerações"
        descricao="De heróis idolatrados a vilões inesquecíveis. Conheça os ícones que transcenderam suas histórias de origem e viraram símbolos da cultura pop."
      />
      <section className="bg-espaco-950 py-16 sm:py-20">
        <div className="container-wide space-y-16">
          {papeis.map((papel) => {
            const lista = personagens.filter((p) => p.papel === papel);
            if (lista.length === 0) return null;
            return (
              <div key={papel}>
                <h2 className="text-2xl font-bold text-white sm:text-3xl">
                  {papel === "Herói"
                    ? "🦸 Heróis"
                    : papel === "Anti-herói"
                      ? "⚡ Anti-heróis"
                      : papel === "Vilão"
                        ? "😈 Vilões"
                        : "🧙 Mentores"}
                </h2>
                <div className="mt-7 grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
                  {lista.map((p) => (
                    <PersonagemCard key={p.nome} personagem={p} />
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </>
  );
}
