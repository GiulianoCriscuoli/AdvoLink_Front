import Link from "next/link";

// Logo "ADvoLink" com o "Link" no degradê ciano e sublinhado.
// className define o contexto: "logo" no topo, "footer-logo" no rodapé (ver main.css).
export default function Logo({ className }: { className: string }) {
  return (
    <Link href="/" aria-label="AdvoLink, página inicial" className={`${className} flex font-bold`}>
      ADvo
      <span className="brand-gradient-text relative">
        Link
        <span className="brand-gradient-bg absolute bottom-0 left-0 h-px w-full opacity-80" />
      </span>
    </Link>
  );
}
