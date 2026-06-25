import { gradientStyle, cn } from "@/lib/utils";
import type { Gradiente } from "@/lib/data";

// Visual decorativo baseado em gradiente + emoji.
// Usado no lugar de imagens para garantir um site rápido, coeso e que nunca quebra.
export function Visual({
  gradiente,
  emoji,
  className,
  emojiClassName,
  children,
}: {
  gradiente: Gradiente;
  emoji: string;
  className?: string;
  emojiClassName?: string;
  children?: React.ReactNode;
}) {
  return (
    <div
      className={cn("relative overflow-hidden", className)}
      style={gradientStyle(gradiente)}
    >
      {/* brilho superior */}
      <div className="pointer-events-none absolute -left-10 -top-10 h-40 w-40 rounded-full bg-white/20 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 right-0 h-32 w-32 rounded-full bg-black/25 blur-2xl" />
      {/* textura de pontos (estrelas) */}
      <div
        className="pointer-events-none absolute inset-0 opacity-25"
        style={{
          backgroundImage:
            "radial-gradient(circle, rgba(255,255,255,0.7) 1px, transparent 1px)",
          backgroundSize: "22px 22px",
        }}
      />
      <span
        className={cn(
          "absolute inset-0 flex items-center justify-center drop-shadow-lg",
          emojiClassName,
        )}
        aria-hidden
      >
        {emoji}
      </span>
      {children}
    </div>
  );
}
