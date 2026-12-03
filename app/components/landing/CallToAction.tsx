import Link from "next/link";

import Reveal from "@/components/ui/Reveal";

// Chamada final: para quem rolou a página toda e já decidiu, sem precisar voltar ao topo.
export default function CallToAction() {
  return (
    <section id="comece" aria-labelledby="comece-title" className="call-to-action section-spacing">
      <Reveal direction="none" className="container mx-auto max-w-2xl px-4 text-center">
        <h2 id="comece-title" className="section-title text-balance">
          Crie sua página em 5 minutos
        </h2>
        <p className="mt-4 text-lg leading-8 text-balance text-(--body-text)">
          Comece pelo plano Gratuito e mude de plano quando quiser.
        </p>
        <div className="mt-8">
          <Link href="/auth/registrar" target="_blank" className="btn-primary">Comece grátis</Link>
        </div>
      </Reveal>
    </section>
  );
}
