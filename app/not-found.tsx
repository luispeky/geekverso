import Link from "next/link";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="relative flex min-h-[70vh] items-center justify-center overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-nebulosa" />
      <div className="absolute inset-0 -z-10 bg-grade opacity-60" />
      <div className="container-wide text-center">
        <p className="text-7xl">🛸</p>
        <h1 className="mt-6 text-5xl font-extrabold text-white sm:text-6xl">404</h1>
        <p className="mt-4 text-lg text-plasma-100/70">
          Este universo não existe... ou foi engolido por um buraco negro.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Button href="/">Voltar ao início</Button>
          <Button href="/universos" variant="secondary">
            Explorar universos
          </Button>
        </div>
      </div>
    </section>
  );
}
