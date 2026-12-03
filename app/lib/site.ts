// Endereço público do site, usado em canonical, Open Graph, sitemap e robots.
// Em produção, defina NEXT_PUBLIC_SITE_URL (ex.: https://advolink.com.br).
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://advolink.com.br").replace(/\/$/, "");

export const SITE_NAME = "ADvoLink";
export const SITE_TITLE = "ADvoLink — Link na bio para advogados";
export const SITE_DESCRIPTION =
  "Reúna WhatsApp, agendamento, site e redes sociais em uma página profissional, feita para a advocacia.";
