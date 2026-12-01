import { Navbar } from "@/components/landing/Navbar";
import Footer from "@/components/landing/Footer";

type LegalPageProps = {
  title: string;
  updatedAt: string;
  intro?: React.ReactNode;
  children: React.ReactNode;
};


export default function LegalPage({ title, updatedAt, intro, children }: LegalPageProps) {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1 px-6 pb-20 pt-8 md:pt-12">
        <article className="mx-auto max-w-3xl">
          <header className="border-b border-(--line) pb-8">
            <h1 className="section-title text-balance">{title}</h1>
            <p className="mt-3 text-sm text-(--body-text) opacity-80">Última atualização: {updatedAt}</p>
            {intro && <div className="legal-intro mt-6">{intro}</div>}
          </header>
          <div className="legal-content mt-10">{children}</div>
        </article>
      </main>
      <Footer />
    </div>
  );
}
