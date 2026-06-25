"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Gamepad2 } from "lucide-react";
import { cn } from "@/lib/utils";

const links = [
  { href: "/universos", label: "Universos" },
  { href: "/categorias", label: "Categorias" },
  { href: "/personagens", label: "Personagens" },
  { href: "/sobre", label: "Sobre" },
];

export function Header() {
  const [aberto, setAberto] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setAberto(false);
  }, [pathname]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled
          ? "border-b border-white/10 bg-espaco-950/85 backdrop-blur-lg"
          : "bg-transparent",
      )}
    >
      <nav className="container-wide flex h-16 items-center justify-between">
        <Link href="/" className="flex items-center gap-2 text-white">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-plasma-500 to-magenta-500 shadow-lg shadow-plasma-900/50">
            <Gamepad2 className="h-5 w-5" />
          </span>
          <span className="text-lg font-bold tracking-tight">
            Geek<span className="text-magenta-300">Verso</span>
          </span>
        </Link>

        <ul className="hidden items-center gap-1 lg:flex">
          {links.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                className={cn(
                  "rounded-full px-4 py-2 text-sm font-medium transition-colors",
                  pathname.startsWith(l.href)
                    ? "bg-white/10 text-white"
                    : "text-plasma-100/80 hover:bg-white/5 hover:text-white",
                )}
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>

        <Link
          href="/universos"
          className="hidden rounded-full bg-gradient-to-r from-plasma-500 to-magenta-500 px-5 py-2 text-sm font-semibold text-white shadow-lg transition-transform hover:scale-105 lg:inline-flex"
        >
          Explorar tudo
        </Link>

        <button
          className="text-white lg:hidden"
          onClick={() => setAberto((v) => !v)}
          aria-label="Abrir menu"
        >
          {aberto ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      {aberto && (
        <div className="border-t border-white/10 bg-espaco-950/95 backdrop-blur-lg lg:hidden">
          <ul className="container-wide flex flex-col py-4">
            {links.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="block rounded-xl px-4 py-3 text-base font-medium text-plasma-100/90 hover:bg-white/5 hover:text-white"
                >
                  {l.label}
                </Link>
              </li>
            ))}
            <li className="mt-2 px-4">
              <Link
                href="/universos"
                className="block rounded-full bg-gradient-to-r from-plasma-500 to-magenta-500 px-5 py-3 text-center text-sm font-semibold text-white"
              >
                Explorar tudo
              </Link>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
