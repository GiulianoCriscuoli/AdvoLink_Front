import Link from "next/link";

import WhatsAppIcon from "@/components/ui/WhatsAppIcon";
import { whatsappLink } from "@/lib/whatsapp";
import { accountLinks, institutionalLinks, menuLinks, type SiteLink } from "@/lib/siteLinks";

const columns: { title: string; links: SiteLink[] }[] = [
  { title: "Navegação", links: menuLinks },
  { title: "Institucional", links: institutionalLinks },
  { title: "Sua conta", links: accountLinks },
];

export default function Footer() {
  return (
    <footer className="site-footer text-white">
      <div className="container mx-auto grid gap-10 px-6 py-14 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr] lg:px-8">
        <div className="max-w-xs">
          <Link href="/" aria-label="AdvoLink, página inicial" className="footer-logo flex font-bold">
            ADvo
            <span className="relative bg-linear-to-r from-cyan-400 via-cyan-500 to-cyan-600 bg-clip-text text-transparent">
              Link
              <span className="absolute bottom-0 left-0 h-px w-full bg-linear-to-r from-cyan-400 via-cyan-500 to-cyan-600 opacity-80" />
            </span>
          </Link>
          <p className="mt-3 leading-7 text-white/80">
            A página profissional do advogado: contato, rede social, agendamento e conteúdo em um só link.
          </p>
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex items-center gap-2 font-semibold text-white/90 transition-colors hover:text-white"
          >
            <WhatsAppIcon className="size-5" />
            Fale com a gente
          </a>
        </div>

        {columns.map((column) => (
          <nav key={column.title} aria-label={column.title}>
            <h2 className="footer-heading">{column.title}</h2>
            <ul className="mt-4 flex flex-col gap-3">
              {column.links.map((link) => (
                <li key={link.href}>
                  {/* âncoras da home (/#...) rolam na mesma aba; páginas próprias abrem em nova aba */}
                  <Link
                    href={link.href}
                    target={link.href.startsWith("/#") ? undefined : "_blank"}
                    className="footer-link"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>

      <div className="border-t border-white/15">
        <div className="container mx-auto flex flex-col gap-2 px-6 py-6 text-sm text-white/70 sm:flex-row sm:justify-between lg:px-8">
          <p>&copy; {new Date().getFullYear()} Giuliano Criscuoli. Todos os direitos reservados.</p>
          <p>Feito para a advocacia.</p>
        </div>
      </div>
    </footer>
  );
}