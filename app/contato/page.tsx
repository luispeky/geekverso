import type { Metadata } from "next";
import { Mail, MessageSquare, Sparkles } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { ContatoForm } from "@/components/sections/ContatoForm";

export const metadata: Metadata = {
  title: "Contato — GeekVerso",
  description:
    "Fale com o GeekVerso: sugira universos, reporte correções ou apenas mande um oi. A comunidade geek constrói este portal junto.",
};

const canais = [
  {
    icon: Sparkles,
    titulo: "Sugira um universo",
    texto: "Sentiu falta de alguma franquia? Conta pra gente e a gente adiciona.",
  },
  {
    icon: MessageSquare,
    titulo: "Corrija um detalhe",
    texto: "Achou um erro de lore ou data? Nerds zelosos são sempre bem-vindos.",
  },
  {
    icon: Mail,
    titulo: "Parcerias",
    texto: "Imprensa, criadores de conteúdo e colaborações: vamos conversar.",
  },
];

export default function ContatoPage() {
  return (
    <>
      <PageHeader
        sobretitulo="Fale com a gente"
        titulo="A comunidade constrói o GeekVerso"
        descricao="Este portal é vivo e cresce com a ajuda dos fãs. Tem uma sugestão, uma correção ou só quer trocar uma ideia geek? A gente adora ouvir."
      />

      <section className="bg-espaco-950 py-16 sm:py-20">
        <div className="container-wide grid gap-10 lg:grid-cols-[1fr_1.3fr]">
          <div className="space-y-5">
            {canais.map((c) => (
              <div key={c.titulo} className="card-vidro flex gap-4 p-5">
                <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-plasma-500 to-magenta-500 text-white">
                  <c.icon className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-bold text-white">{c.titulo}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-plasma-100/65">
                    {c.texto}
                  </p>
                </div>
              </div>
            ))}
            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
              <p className="text-sm text-plasma-100/60">
                Prefere e-mail direto?
              </p>
              <a
                href="mailto:contato@geekverso.com"
                className="text-sm font-semibold text-magenta-300 hover:text-magenta-200"
              >
                contato@geekverso.com
              </a>
            </div>
          </div>

          <ContatoForm />
        </div>
      </section>
    </>
  );
}
