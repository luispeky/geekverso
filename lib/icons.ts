// Mapeamento de ícones (lucide-react) por categoria, mantido fora do data.ts
// porque componentes React não devem ser serializados como dados.
import {
  Shield,
  Rocket,
  Sparkles,
  Cat,
  Gamepad2,
  Dices,
  type LucideIcon,
} from "lucide-react";
import type { CategoriaSlug } from "./data";

export const iconeCategoria: Record<CategoriaSlug, LucideIcon> = {
  herois: Shield,
  scifi: Rocket,
  fantasia: Sparkles,
  anime: Cat,
  games: Gamepad2,
  rpg: Dices,
};
