import Link from "next/link";
import { Gamepad2, Instagram, Youtube, Twitch, Github } from "lucide-react";
import { categorias } from "@/lib/data";

const colunas = [
  {
    titulo: "Explorar",
    links: [
      { href: "/universos", label: "Todos os universos" },
      { href: "/categorias", label: "Categorias" },
      { href: "/personagens", label: "Personagens" },
    ],
  },
  {
    titulo: "GeekVerso",
    links: [
      { href: "/sobre", label: "Sobre o portal" },
      { href: "/contato", label: "Fale com a gente" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-espaco-950">
      <div className="container-wide grid gap-10 py-14 md:grid-cols-4">
        <div className="md:col-span-2">
          <Link href="/" className="flex items-center gap-2 text-white">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-plasma-500 to-magenta-500">
              <Gamepad2 className="h-5 w-5" />
            </span>
            <span className="text-lg font-bold">
              Geek<span className="text-magenta-300">Verso</span>
            </span>
          </Link>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-plasma-100/60">
            O portal que reúne todos os universos do mundo geek num só lugar —
            heróis, sci-fi, fantasia, animes, games e RPG. Feito por nerds, para
            nerds. Escolha seu universo e mergulhe.
          </p>
          <div className="mt-5 flex gap-3">
            {[Instagram, Youtube, Twitch, Github].map((Icon, i) => (
              <span
                key={i}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white/5 text-plasma-100/70 transition-colors hover:bg-white/15 hover:text-white"
              >
                <Icon className="h-4 w-4" />
              </span>
            ))}
          </div>
        </div>

        {colunas.map((col) => (
          <div key={col.titulo}>
            <h4 className="text-sm font-semibold uppercase tracking-wide text-white">
              {col.titulo}
            </h4>
            <ul className="mt-4 space-y-2.5">
              {col.links.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-sm text-plasma-100/60 transition-colors hover:text-magenta-300"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="border-t border-white/10">
        <div className="container-wide flex flex-col items-center justify-between gap-3 py-6 text-xs text-plasma-100/50 sm:flex-row">
          <p>
            © {new Date().getFullYear()} GeekVerso. Universos e personagens
            pertencem aos seus respectivos criadores.
          </p>
          <div className="flex flex-wrap justify-center gap-x-4 gap-y-1">
            {categorias.map((c) => (
              <Link
                key={c.slug}
                href={`/categorias/${c.slug}`}
                className="transition-colors hover:text-magenta-300"
              >
                {c.curto}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
