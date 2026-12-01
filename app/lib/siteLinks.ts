// Links do site num lugar só: o menu principal (Navbar) e o rodapé leem daqui.
// Os hrefs começam com "/" para funcionarem também fora da página inicial.

export type SiteLink = { href: string; label: string };

export const menuLinks: SiteLink[] = [
  { href: "/#como-funciona", label: "Como Funciona" },
  { href: "/#planos", label: "Planos" },
  { href: "/#contato", label: "Contato" },
];

// Páginas institucionais que só aparecem no rodapé.
// Ao criar as próximas (Sobre, Termos de uso, FAQ, Novidades, Preços), é só adicionar aqui.
export const institutionalLinks: SiteLink[] = [
  { href: "/conformidade-oab", label: "Conformidade com a OAB" },
  { href: "/politica-de-privacidade", label: "Política de Privacidade" },
];

export const accountLinks: SiteLink[] = [
  { href: "/auth/login", label: "Entrar" },
  { href: "/auth/registrar", label: "Criar conta grátis" },
];
