import type { MetadataRoute } from "next";

import { SITE_URL } from "@/lib/site";

// Ao criar páginas públicas novas (Sobre, Termos, FAQ...), adicione aqui.
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${SITE_URL}/`, changeFrequency: "weekly", priority: 1 },
    { url: `${SITE_URL}/auth/registrar`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/conformidade-oab`, changeFrequency: "yearly", priority: 0.5 },
    { url: `${SITE_URL}/politica-de-privacidade`, changeFrequency: "yearly", priority: 0.3 },
  ];
}
