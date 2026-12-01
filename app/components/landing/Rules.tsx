import Link from "next/link";
import { Check } from "lucide-react";

import Reveal from "@/components/ui/Reveal";

const rules = [
  {
    title: "Sem preços na página",
    description: "Honorários, descontos e formas de pagamento não aparecem para quem visita.",
  },
  {
    title: "Sem promessa de resultado",
    description: "A página informa quem você é e como falar com você, sem garantir êxito em causas.",
  },
  {
    title: "Visual sóbrio",
    description: "Nada de selos, rankings ou avaliações de clientes.",
  },
  {
    title: "Identificação profissional",
    description: "Seu nome e número da OAB em destaque, como pedem as normas.",
  },
];

export default function Rules() {
  return (
    <section id="conformidade-oab" aria-labelledby="conformidade-oab-title" className="section-spacing pb-8 md:pb-10">
      <div className="container mx-auto max-w-5xl px-4 md:px-8">
        <Reveal direction="none" className="mx-auto max-w-2xl text-center">
          <h2 id="conformidade-oab-title" className="section-title text-balance">
            Feito dentro das regras da OAB
          </h2>
          <p className="mt-4 text-lg leading-8 text-balance text-(--body-text)">
            O AdvoLink foi pensado de acordo com o Provimento 205/2021 e o Código de Ética da OAB: sua página
            informa, sem fazer propaganda.
          </p>
        </Reveal>

        <Reveal direction="none" delay={0.15}>
          <ul className="mt-12 grid gap-6 sm:grid-cols-2">
            {rules.map((rule) => (
              <li key={rule.title} className="oab-rule flex gap-4">
                <Check aria-hidden className="mt-1 size-6 shrink-0 text-(--background-primary)" />
                <div>
                  <h3 className="oab-rule-title">{rule.title}</h3>
                  <p className="mt-1 leading-7 text-(--body-text)">{rule.description}</p>
                </div>
              </li>
            ))}
          </ul>

          <p className="mt-12 text-center">
            <Link href="/conformidade-oab" target="_blank" className="oab-rules-link">
              Entenda as regras de publicidade na advocacia
            </Link>
          </p>
        </Reveal>
      </div>
    </section>
  );
}
