import { Navbar } from "@/components/landing/Navbar";
import Hero from "@/components/landing/Hero";
// import { Features } from "@/components/landing/Features";
import Footer from "@/components/landing/Footer";
import HowItWorks from "./components/landing/HowItWorks";
import Rules from "@/components/landing/Rules";
import Pricing from "@/components/landing/Pricing";
import Contact from "@/components/landing/Contact";
import CallToAction from "@/components/landing/CallToAction";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/site";

// Dados estruturados (schema.org) para o Google entender o produto e os planos.
// Mantenha os preços em sincronia com o componente Pricing.
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: SITE_NAME,
      url: SITE_URL,
      logo: `${SITE_URL}/icon.svg`,
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: SITE_NAME,
      inLanguage: "pt-BR",
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
    {
      "@type": "SoftwareApplication",
      name: SITE_NAME,
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web",
      description: SITE_DESCRIPTION,
      url: SITE_URL,
      publisher: { "@id": `${SITE_URL}/#organization` },
      offers: [
        { "@type": "Offer", name: "Gratuito", price: "0", priceCurrency: "BRL" },
        { "@type": "Offer", name: "Essencial", price: "9.90", priceCurrency: "BRL" },
        { "@type": "Offer", name: "Profissional", price: "20.90", priceCurrency: "BRL" },
      ],
    },
  ],
};

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
        <Navbar />
      <main className="flex-1">
        <Hero />
        <HowItWorks />
        <Rules />
        <Pricing />
        <Contact />
        <CallToAction />
        {/* <Features /> */}
      </main>
      <Footer />
    </div>
  );
}
