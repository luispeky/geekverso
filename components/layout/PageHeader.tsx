export function PageHeader({
  sobretitulo,
  titulo,
  descricao,
}: {
  sobretitulo: string;
  titulo: string;
  descricao: string;
}) {
  return (
    <section className="relative overflow-hidden bg-espaco-950 pb-12 pt-32 sm:pb-16 sm:pt-40">
      <div className="absolute inset-0 -z-10 bg-nebulosa" />
      <div className="absolute inset-0 -z-10 bg-grade opacity-60" />
      <div className="absolute -left-20 top-24 h-72 w-72 rounded-full bg-plasma-600/20 blur-3xl" />
      <div className="absolute right-0 top-10 h-72 w-72 rounded-full bg-ciano-600/15 blur-3xl" />
      <div className="container-wide">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-magenta-300">
          {sobretitulo}
        </p>
        <h1 className="mt-3 max-w-3xl text-4xl font-extrabold leading-tight text-white sm:text-5xl">
          {titulo}
        </h1>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-plasma-100/75">
          {descricao}
        </p>
      </div>
    </section>
  );
}
