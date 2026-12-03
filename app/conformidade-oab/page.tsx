import type { Metadata } from "next";
import Link from "next/link";

import LegalPage from "@/components/legal/LegalPage";

export const metadata: Metadata = {
  title: "Conformidade com a OAB — ADvoLink",
  alternates: { canonical: "/conformidade-oab" },
  description:
    "Como o AdvoLink foi pensado para a publicidade na advocacia, de acordo com o Provimento 205/2021 e o Código de Ética e Disciplina da OAB.",
};

export default function ConformidadeOabPage() {
  return (
    <LegalPage
      title="Conformidade com a OAB"
      updatedAt="1º de dezembro de 2026"
      intro={
        <p>
          A advocacia tem regras próprias de publicidade. O AdvoLink foi pensado para que sua página seja
          informativa e sóbria, como pedem o <strong>Provimento nº 205/2021</strong> do Conselho Federal da
          OAB, o <strong>Código de Ética e Disciplina da OAB</strong> e o{" "}
          <strong>Estatuto da Advocacia</strong> (Lei nº 8.906/1994).
        </p>
      }
    >
      <h2>Publicidade informativa, não mercantil</h2>
      <p>
        As normas da OAB permitem que o advogado divulgue seu trabalho e produza conteúdo jurídico, inclusive
        na internet e nas redes sociais, desde que a comunicação tenha caráter informativo e não configure
        captação de clientela nem mercantilização da profissão. Uma página no AdvoLink funciona como um cartão
        de visitas digital: reúne quem você é, onde atua e como falar com você.
      </p>

      <h2>O que você pode incluir na sua página</h2>
      <ul>
        <li>Seu nome e o número de inscrição na OAB, com a seccional.</li>
        <li>Áreas de atuação, formação acadêmica e títulos.</li>
        <li>Endereço do escritório, horário de atendimento e canais de contato, como WhatsApp, e-mail e agendamento.</li>
        <li>Links para seu site, suas redes sociais e o perfil do escritório.</li>
        <li>Conteúdo jurídico informativo, como artigos, vídeos e explicações sobre direitos.</li>
        <li>Foto profissional e a identidade visual do seu escritório, com discrição.</li>
      </ul>

      <h2>O que evitar</h2>
      <ul>
        <li>Mencionar valores de honorários, tabelas, descontos, gratuidade ou formas de pagamento como chamariz.</li>
        <li>Prometer resultados ou garantir o êxito de uma causa.</li>
        <li>Citar clientes ou casos concretos, ou divulgar dados que identifiquem quem você atende.</li>
        <li>Usar linguagem sensacionalista ou comparativa, como “o melhor advogado da cidade”.</li>
        <li>Ostentar bens, estilo de vida ou estrutura para atrair clientes.</li>
        <li>Oferecer serviços de forma ativa a pessoas indeterminadas ou associar a advocacia a outras atividades.</li>
      </ul>

      <h2>Como o AdvoLink ajuda</h2>
      <ul>
        <li>Os campos da página foram pensados para informações profissionais: identificação, atuação e contato.</li>
        <li>O visual é sóbrio por padrão, sem selos de “mais procurado”, avaliações de clientes ou contadores de casos ganhos.</li>
        <li>
          As métricas de visualizações e cliques ficam só com você: servem para entender o alcance da sua
          página, e não aparecem para quem a visita.
        </li>
      </ul>

      <h2>A responsabilidade pelo conteúdo</h2>
      <p>
        O AdvoLink é uma ferramenta. O que é publicado em cada página é de responsabilidade do advogado ou do
        escritório que a mantém, e cabe a cada profissional observar as normas da OAB e as orientações da sua
        seccional. Este texto é um resumo para orientação e não substitui a leitura das normas nem constitui
        consultoria.
      </p>
      <p>
        Se encontrar uma página no AdvoLink que pareça desrespeitar essas regras, fale com a gente pelo{" "}
        <Link href="/#contato">formulário de contato</Link>.
      </p>

      <h2>Onde ler as normas</h2>
      <ul>
        <li>Provimento nº 205/2021 do Conselho Federal da OAB, sobre publicidade e marketing jurídico.</li>
        <li>Código de Ética e Disciplina da OAB, no capítulo sobre publicidade profissional.</li>
        <li>
          <a href="https://www.planalto.gov.br/ccivil_03/leis/l8906.htm" target="_blank" rel="noopener noreferrer">
            Estatuto da Advocacia e da OAB (Lei nº 8.906/1994)
          </a>
          .
        </li>
      </ul>
    </LegalPage>
  );
}
