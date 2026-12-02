import { Metadata } from "next";
import { ProjectsGrid } from "@/components/ProjectsGrid";

export const metadata: Metadata = {
  title: "Portfolio Progetti e Cantieri Realizzati nel Lazio",
  description:
    "Scopri i cantieri realizzati da L.I-Costruzioni SRL tra Terracina, Roma, Latina, Sabaudia, San Felice Circeo, Itri e Frosinone: ville, ristrutturazioni di pregio, impianti radianti e locali commerciali.",
  alternates: {
    canonical: "/progetti",
  },
  openGraph: {
    title: "Portfolio Opere & Cantieri | L.I-Costruzioni SRL",
    description:
      "Case study fotografici di nuove costruzioni, ristrutturazioni chiavi in mano e riqualificazioni energetiche nel Lazio.",
    url: "https://www.li-costruzionisrl.it/progetti",
    type: "website",
  },
};

export default function ProjectsPage() {
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "https://www.li-costruzionisrl.it/",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Progetti",
        item: "https://www.li-costruzionisrl.it/progetti",
      },
    ],
  };

  return (
    <div className="pt-32 pb-24 px-6 min-h-screen bg-slate-50/30">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbSchema).replace(/</g, "\\u003c"),
        }}
      />

      <div className="max-w-7xl mx-auto">
        <header className="text-center mb-12">
          <span className="text-amber-600 font-black uppercase tracking-[0.3em] text-[10px] mb-4 block">
            Portfolio Opere Realizzate
          </span>
          <h1 className="text-4xl md:text-6xl font-black mb-6 text-slate-900 tracking-tighter uppercase">
            Cantieri & Opere d&apos;
            <span className="text-amber-500">Eccellenza</span>
          </h1>
          <p className="text-slate-600 max-w-2xl mx-auto text-sm sm:text-base">
            Esplora le nostre realizzazioni nel Lazio per categoria oppure apri
            la scheda tecnica di ogni intervento.
          </p>
        </header>

        <ProjectsGrid />
      </div>
    </div>
  );
}
