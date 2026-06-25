import type { Metadata } from "next";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: "GeekVerso — Todos os universos do mundo geek num só lugar",
  description:
    "O portal completo da cultura geek: super-heróis, ficção científica, fantasia, animes, games e RPG. Explore Marvel, Star Wars, Senhor dos Anéis, One Piece, Zelda, D&D e dezenas de outros universos.",
  keywords: [
    "geek",
    "nerd",
    "Marvel",
    "DC",
    "Star Wars",
    "anime",
    "games",
    "RPG",
    "cultura pop",
    "Senhor dos Anéis",
    "One Piece",
    "Pokémon",
  ],
  openGraph: {
    title: "GeekVerso — O multiverso do mundo geek",
    description:
      "Heróis, sci-fi, fantasia, animes, games e RPG. Todos os universos geek reunidos num só portal.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
