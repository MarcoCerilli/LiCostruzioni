import { Metadata } from "next";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import {
  PartnerLogo,
  TeamMember,
  TeamMemberCard,
} from "@/components/AboutInteractiveCards";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Award } from "lucide-react";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Chi Siamo, Direzione Tecnica e Attestazione SOA",
  description:
    "Da oltre 30 anni L.I-Costruzioni SRL opera nell'edilizia di pregio nel Lazio con maestranze interne, mezzi propri e Attestazione SOA N. 8148/69/07. Conosci la direzione tecnica: Alfredo, Luca e Jessica Iaboni.",
  alternates: {
    canonical: "/chi-siamo",
  },
  openGraph: {
    title: "Chi Siamo & Direzione Tecnica | L.I-Costruzioni SRL",
    description:
      "Oltre 30 anni di esperienza in cantiere, direzione lavori diretta e partner certificati Mapei, Kerakoll, Gyproc, Fassa Bortolo e Fischer.",
    url: "https://www.li-costruzionisrl.it/chi-siamo",
    type: "website",
  },
};

const team: TeamMember[] = [
  {
    name: "Alfredo Iaboni",
    phone: "339 3274092",
    roleTitle: "Direzione Tecnica Cantieri",
    role: "technical",
    src: "/team/avatar-alfredo.jpg",
  },
  {
    name: "Luca Iaboni",
    phone: "324 8643886",
    roleTitle: "Amministratore & Progettista",
    role: "design",
    src: "/team/avatar-luca.jpg",
  },
  {
    name: "Jessica Iaboni",
    phone: "389 5996660",
    roleTitle: "Amministrazione & Contratti",
    role: "admin",
    src: "/team/avatar-jessica.jpg",
  },
];

const partners = [
  { name: "Mapei", src: "/logos/mapei.png" },
  { name: "Kerakoll", src: "/logos/kerakoll.png" },
  { name: "Gyproc", src: "/logos/gyproc.png" },
  { name: "Fassa Bortolo", src: "/logos/fassa.png" },
  { name: "Fischer", src: "/logos/fisher.png" },
  { name: "Project", src: "/logos/logo-Project.png" },
];

export default function AboutPage() {
  const storiaImg = PlaceHolderImages.find(
    (img) => img.id === "storia-azienda",
  );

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
        name: "Chi Siamo",
        item: "https://www.li-costruzionisrl.it/chi-siamo",
      },
    ],
  };

  return (
    <div className="pt-28 md:pt-36 pb-20 px-6 min-h-screen bg-slate-50/50">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbSchema).replace(/</g, "\\u003c"),
        }}
      />

      <div className="max-w-6xl mx-auto">
        {/* SEZIONE 1: STORIA */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-24">
          <div className="order-2 lg:order-1 space-y-6">
            <span className="text-amber-600 font-black uppercase tracking-widest text-[10px] flex items-center gap-2">
              <Award size={13} /> Oltre 30 Anni di Storia
            </span>
            <h1 className="text-3xl md:text-5xl font-black text-slate-900 tracking-tighter uppercase leading-tight">
              L&apos;Ingegneria del Costruire, <br />
              <span className="text-amber-500">La Passione del Creare.</span>
            </h1>
            <p className="text-base text-slate-600 leading-relaxed max-w-lg">
              L.I-Costruzioni rappresenta un punto di riferimento per
              l&apos;edilizia di pregio nel Lazio. Uniamo maestranze interne
              specializzate, attrezzature moderne di proprietà e attestazione{" "}
              <strong>SOA N. 8148/69/07</strong> per garantire solidità,
              rispetto dei tempi e trasparenza economica.
            </p>

            <div className="flex flex-wrap gap-8 py-6 border-t border-slate-200">
              <div>
                <p className="text-3xl font-black text-slate-900">30+</p>
                <p className="text-[10px] font-bold uppercase tracking-tight text-amber-600">
                  Anni di Esperienza
                </p>
              </div>
              <Link
                href="/certificazione-soa"
                className="group inline-flex flex-col justify-center px-3.5 py-2 -my-2 rounded-2xl bg-amber-500/10 border border-amber-500/25 hover:bg-amber-500/20 hover:border-amber-500/50 active:scale-[0.98] transition-all"
              >
                <p className="text-3xl font-black text-slate-900 group-hover:text-amber-700 transition-colors flex items-center gap-1">
                  <span>SOA</span>
                  <ArrowUpRight
                    className="h-4 w-4 text-amber-600 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                    aria-hidden="true"
                  />
                </p>
                <p className="text-[10px] font-bold uppercase tracking-tight text-amber-700">
                  N. 8148/69/07
                </p>
              </Link>
              <div>
                <p className="text-3xl font-black text-slate-900">100%</p>
                <p className="text-[10px] font-bold uppercase tracking-tight text-amber-600">
                  Qualità Certificata
                </p>
              </div>
            </div>
          </div>

          <div className="relative aspect-square lg:aspect-[1.2/1] rounded-3xl overflow-hidden shadow-2xl order-1 lg:order-2 border-4 border-white bg-slate-200">
            {storiaImg && (
              <Image
                src={storiaImg.imageUrl}
                alt="Radici e Cantiere L.I-Costruzioni"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
                priority
              />
            )}
          </div>
        </section>

        {/* SEZIONE 2: LA DIREZIONE TECNICA */}
        <section className="mb-24">
          <div className="text-center mb-14 space-y-3">
            <span className="text-amber-600 font-black uppercase tracking-widest text-[10px] block">
              Leadership & Competenze
            </span>
            <h2 className="text-3xl md:text-4xl font-black text-slate-900 tracking-tighter uppercase">
              La Direzione Tecnica
            </h2>
            <p className="text-slate-500 text-sm max-w-xl mx-auto">
              I referenti diretti per ogni fase del cantiere, dalla progettazione
              ingegneristica alla consegna delle chiavi.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {team.map((member, i) => (
              <TeamMemberCard key={i} member={member} />
            ))}
          </div>
        </section>

        {/* SEZIONE 3: PARTNER & FORNITORI CERTIFICATI */}
        <section className="mb-24 px-4">
          <div className="text-center mb-10">
            <span className="text-slate-600 font-black uppercase tracking-[0.25em] text-[10px] block mb-2">
              Qualità dei Materiali
            </span>
            <h2 className="text-xl font-black text-slate-900 uppercase tracking-tight">
              Partner Tecnici & Fornitori Selezionati
            </h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {partners.map((p, i) => (
              <PartnerLogo key={i} partner={p} />
            ))}
          </div>
        </section>

        {/* SEZIONE 4: CTA CONTATTI */}
        <section className="max-w-4xl mx-auto pb-12">
          <div className="bg-slate-950 rounded-3xl p-8 md:p-12 text-center shadow-2xl relative overflow-hidden border border-white/10">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(194,146,67,0.10),transparent_70%)]" />
            <div className="relative z-10 space-y-5">
              <h2 className="text-2xl md:text-4xl font-black text-white tracking-tighter uppercase leading-tight">
                Inizia il tuo Progetto con <br />
                <span className="text-amber-500">L.I-Costruzioni</span>
              </h2>
              <p className="text-slate-400 text-sm sm:text-base max-w-lg mx-auto">
                Prenota un sopralluogo tecnico gratuito direttamente con la
                nostra direzione lavori.
              </p>
              <Button
                size="lg"
                className="bg-amber-500 text-slate-950 hover:bg-amber-400 font-bold rounded-xl uppercase tracking-widest text-xs h-12 px-7 shadow-lg shadow-amber-500/15"
                asChild
              >
                <Link href="/contatti" className="inline-flex items-center gap-2">
                  Richiedi Sopralluogo <ArrowRight size={15} />
                </Link>
              </Button>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
