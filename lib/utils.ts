import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import type { Gradiente } from "./data";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function gradientStyle(g: Gradiente): React.CSSProperties {
  const stops = g.via ? `${g.from}, ${g.via}, ${g.to}` : `${g.from}, ${g.to}`;
  return { backgroundImage: `linear-gradient(135deg, ${stops})` };
}
