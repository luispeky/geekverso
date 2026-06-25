import { cn } from "@/lib/utils";

export function SectionTitle({
  sobretitulo,
  titulo,
  descricao,
  centralizado = false,
  className,
}: {
  sobretitulo?: string;
  titulo: string;
  descricao?: string;
  centralizado?: boolean;
  className?: string;
}) {
  return (
    <div
      className={cn("max-w-2xl", centralizado && "mx-auto text-center", className)}
    >
      {sobretitulo && (
        <p className="mb-2 text-sm font-semibold uppercase tracking-[0.2em] text-magenta-300">
          {sobretitulo}
        </p>
      )}
      <h2 className="text-3xl font-bold leading-tight text-white sm:text-4xl">
        {titulo}
      </h2>
      {descricao && (
        <p className="mt-4 text-base leading-relaxed text-plasma-100/70">
          {descricao}
        </p>
      )}
    </div>
  );
}
