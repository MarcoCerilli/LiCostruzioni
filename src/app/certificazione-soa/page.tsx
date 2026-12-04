import { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  Building2,
  CheckCircle2,
  FileCheck2,
  HardHat,
  ShieldCheck,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export const metadata: Metadata = {
  title:
    "Impresa Certificata SOA a Terracina e nel Lazio | Attestazione N. 8148/69/07",
  description:
    "L.I-Costruzioni SRL è tra le aziende certificate SOA con sede a Terracina (LT), operativa in tutto il Lazio. Attestazione SOA N. 8148/69/07 del 20/07/2026 per appalti pubblici, grandi commesse e ristrutturazioni qualificate.",
  alternates: {
    canonical: "/certificazione-soa",
  },
  keywords: [
    "aziende certificate SOA Terracina",
    "impresa edile certificata SOA Terracina",
    "imprese edili SOA Terracina",
    "certificazione SOA provincia di Latina",
    "impresa certificata SOA Lazio",
    "appalti pubblici Terracina",
    "Attestazione SOA 8148/69/07",
  ],
  openGraph: {
    title:
      "Impresa Edile Certificata SOA a Terracina e nel Lazio | L.I-Costruzioni SRL",
    description:
      "Attestazione SOA N. 8148/69/07 del 20/07/2026. Solidità tecnica, maestranze dirette e qualificazione per appalti pubblici e commesse private nel Lazio.",
    url: "https://www.li-costruzionisrl.it/certificazione-soa",
    type: "website",
  },
};

const soaFaqs = [
  {
    question:
      "L.I-Costruzioni SRL è un'azienda edile certificata SOA con sede a Terracina?",
    answer:
      "Sì. L.I-Costruzioni SRL ha sede legale e operativa a Terracina (LT) in Via Appia Antica 22 (P.IVA 03144440595) ed è in possesso dell'Attestazione SOA ufficiale N. 8148/69/07 del 20/07/2026, operando su tutto il territorio del Lazio.",
  },
  {
    question: "Qual è il numero ufficiale dell'Attestazione SOA?",
    answer:
      "L'Attestazione SOA di L.I-Costruzioni SRL è la N. 8148/69/07 rilasciata il 20/07/2026, che attesta i requisiti economici, tecnici e organizzativi previsti dalla normativa vigente per l'esecuzione di opere pubbliche e commesse strutturate.",
  },
  {
    question:
      "Quando è obbligatoria o consigliata la qualificazione SOA per un cantiere?",
    answer:
      "La qualificazione SOA è obbligatoria per partecipare agli appalti pubblici di importo superiore alle soglie di legge e per interventi privati che accedono a specifici incentivi o superano la soglia di legge dei 516.000 euro. Anche su ristrutturazioni e costruzioni private sotto soglia rappresenta una tutela concreta sull'affidabilità dell'impresa.",
  },
  {
    question:
      "Quali garanzie offre un'impresa certificata SOA rispetto a una ditta non qualificata?",
    answer:
      "L'ottenimento della certificazione SOA richiede verifiche rigorose su solidità finanziaria, regolarità contributiva e fiscale, esperienza maturata in cantiere, dotazione di mezzi propri, personale assunto e direzione tecnica qualificata.",
  },
  {
    question: "Operate solo a Terracina o in tutto il Lazio?",
    answer:
      "Pur avendo sede operativa a Terracina (LT), L.I-Costruzioni SRL opera con maestranze dirette e logistica integrata su tutto il territorio del Lazio per commesse residenziali, commerciali, condominiali e appalti pubblici.",
  },
];

const guarantees = [
  {
    icon: ShieldCheck,
    title: "Solidità Finanziaria & Regolarità",
    desc: "Requisiti economici, bilancio e regolarità contributiva verificati da un Organismo di Attestazione autorizzato.",
  },
  {
    icon: HardHat,
    title: "Maestranze Dirette & Mezzi Propri",
    desc: "Personale interno qualificato, attrezzature di proprietà e direzione tecnica continuativa in cantiere.",
  },
  {
    icon: Building2,
    title: "Appalti Pubblici & Grandi Commesse",
    desc: "Abilitazione ufficiale all'esecuzione di lavori pubblici, infrastrutture civili e interventi complessi.",
  },
  {
    icon: FileCheck2,
    title: "Tutela per Privati e Condomini",
    desc: "Standard documentali, computi analitici, cronoprogrammi certi e tracciabilità dei materiali certificati.",
  },
];

export default function SoaCertificationPage() {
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
        name: "Certificazione SOA",
        item: "https://www.li-costruzionisrl.it/certificazione-soa",
      },
    ],
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: soaFaqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  const webPageSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Impresa Certificata SOA a Terracina e nel Lazio | L.I-Costruzioni SRL",
    url: "https://www.li-costruzionisrl.it/certificazione-soa",
    description:
      "Scheda ufficiale sull'Attestazione SOA N. 8148/69/07 del 20/07/2026 di L.I-Costruzioni SRL con sede a Terracina (LT).",
    about: {
      "@type": "ConstructionBusiness",
      name: "L.I-Costruzioni SRL",
      vatID: "IT03144440595",
      url: "https://www.li-costruzionisrl.it",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Via Appia Antica 22",
        addressLocality: "Terracina",
        addressRegion: "LT",
        postalCode: "04019",
        addressCountry: "IT",
      },
      hasCredential: {
        "@type": "EducationalOccupationalCredential",
        credentialCategory: "Attestazione SOA",
        identifier: "8148/69/07",
        name: "Attestazione SOA N. 8148/69/07 del 20/07/2026",
      },
    },
  };

  return (
    <article className="pt-28 md:pt-32 pb-20 md:pb-24 px-4 sm:px-6 min-h-screen bg-slate-50/50">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbSchema).replace(/</g, "\\u003c"),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqSchema).replace(/</g, "\\u003c"),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(webPageSchema).replace(/</g, "\\u003c"),
        }}
      />

      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <header className="text-center max-w-4xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/25 text-amber-700 text-[10px] font-black uppercase tracking-[0.2em] mb-6">
            <Award className="h-3.5 w-3.5 text-amber-600" />
            <span>Attestazione SOA • N. 8148/69/07</span>
          </div>

          <h1 className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-slate-900 tracking-tighter uppercase leading-tight mb-6">
            Impresa Edile Certificata{" "}
            <span className="text-amber-500">SOA</span> a Terracina e nel Lazio
          </h1>

          <p className="text-slate-600 text-base md:text-lg leading-relaxed max-w-3xl mx-auto mb-8">
            <strong>L.I-Costruzioni SRL</strong> unisce oltre trent&apos;anni
            di esperienza in cantiere dal 1990 alla qualificazione ufficiale{" "}
            <strong>SOA N. 8148/69/07 del 20/07/2026</strong>: un punto di
            riferimento a Terracina (LT) e in tutto il Lazio per appalti
            pubblici, nuove costruzioni e ristrutturazioni strutturate.
          </p>

          <div className="flex flex-col sm:flex-row flex-wrap justify-center gap-3.5">
            <Button
              size="lg"
              className="w-full sm:w-auto bg-slate-900 text-white hover:bg-amber-500 hover:text-slate-950 font-bold h-12 px-7 rounded-xl uppercase text-xs tracking-wider shadow-md"
              asChild
            >
              <Link href="/contatti" className="inline-flex items-center justify-center gap-2">
                Richiedi Preventivo o Gara <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>

            <Button
              variant="outline"
              size="lg"
              className="w-full sm:w-auto border-slate-300 text-slate-700 hover:bg-white hover:text-slate-900 hover:border-slate-900 font-bold h-12 px-7 rounded-xl uppercase text-xs tracking-wider bg-white"
              asChild
            >
              <Link href="/progetti">Esplora i Cantieri</Link>
            </Button>
          </div>
        </header>

        {/* Scheda Dati Ufficiali Verificabili */}
        <section
          aria-labelledby="dati-soa-ufficiali"
          className="mb-16 md:mb-20 bg-slate-950 text-white rounded-3xl p-5 sm:p-8 md:p-12 shadow-2xl border border-white/10"
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 pb-6 border-b border-white/10">
            <div>
              <span className="text-amber-400 font-black uppercase tracking-[0.25em] text-[10px] block mb-2">
                Dati Aziendali Verificabili
              </span>
              <h2
                id="dati-soa-ufficiali"
                className="text-2xl md:text-3xl font-black text-white uppercase tracking-tight"
              >
                Scheda Qualificazione SOA
              </h2>
            </div>
            <p className="text-xs font-mono text-amber-400 font-bold uppercase tracking-wider">
              Attestazione N. 8148/69/07 del 20/07/2026
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {[
              {
                label: "Ragione Sociale",
                value: "L.I-Costruzioni SRL",
              },
              {
                label: "Attestazione SOA",
                value: "N. 8148/69/07 del 20/07/2026",
              },
              {
                label: "Partita IVA",
                value: "03144440595",
              },
              {
                label: "Sede Legale e Operativa",
                value: "Via Appia Antica 22, 04019 Terracina (LT)",
              },
              {
                label: "Posta Elettronica Certificata (PEC)",
                value: "licostruzionisrls@pec.buffetti.it",
                isEmail: true,
              },
              {
                label: "Contatto Diretto",
                value: "+39 324 864 3886",
                href: "tel:+393248643886",
              },
            ].map((item) => (
              <div
                key={item.label}
                className="p-5 rounded-2xl bg-white/5 border border-white/10 min-w-0"
              >
                <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-1.5">
                  {item.label}
                </p>
                {item.href ? (
                  <a
                    href={item.href}
                    className="block text-sm font-bold text-white hover:text-amber-400 transition-colors whitespace-nowrap"
                  >
                    {item.value}
                  </a>
                ) : (
                  <p
                    className={`text-sm font-bold text-white ${
                      item.isEmail ? "break-all sm:break-words" : "break-words"
                    }`}
                  >
                    {item.value}
                  </p>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Cosa garantisce un'impresa certificata SOA */}
        <section className="mb-20">
          <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
            <span className="text-amber-600 font-black uppercase tracking-[0.25em] text-[10px] block">
              Valore per il Committente
            </span>
            <h2 className="text-2xl md:text-4xl font-black text-slate-900 uppercase tracking-tighter">
              Cosa garantisce un&apos;impresa certificata SOA
            </h2>
            <p className="text-slate-600 text-sm md:text-base leading-relaxed">
              Scegliere un&apos;azienda qualificata SOA significa affidare il
              cantiere a un&apos;organizzazione verificata sotto il profilo
              tecnico, economico e della sicurezza.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {guarantees.map((item) => (
              <Card
                key={item.title}
                className="bg-white border border-slate-200/80 shadow-sm rounded-3xl p-2"
              >
                <CardHeader>
                  <div className="h-11 w-11 rounded-xl bg-slate-900 flex items-center justify-center mb-4">
                    <item.icon className="h-5 w-5 text-amber-500" />
                  </div>
                  <CardTitle className="text-base font-black text-slate-900 uppercase tracking-tight">
                    {item.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                  {item.desc}
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* FAQ Tecniche SOA */}
        <section className="mb-16 md:mb-20 bg-white rounded-3xl p-5 sm:p-8 md:p-12 border border-slate-200/80 shadow-sm">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-10">
              <span className="text-amber-600 font-black uppercase tracking-[0.25em] text-[10px] block mb-2">
                Approfondimenti Tecnici & Normativi
              </span>
              <h2 className="text-2xl md:text-4xl font-black text-slate-900 uppercase tracking-tighter">
                Domande Frequenti sulla Certificazione SOA
              </h2>
            </div>

            <div className="space-y-4">
              {soaFaqs.map((faq) => (
                <div
                  key={faq.question}
                  className="p-4 sm:p-6 rounded-2xl bg-slate-50 border border-slate-100"
                >
                  <h3 className="text-sm font-black text-slate-900 uppercase tracking-tight mb-2 flex items-start gap-2.5">
                    <CheckCircle2 className="h-4 w-4 text-amber-500 shrink-0 mt-0.5" />
                    <span>{faq.question}</span>
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed pl-0 sm:pl-6">
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Finale */}
        <section className="bg-slate-950 rounded-3xl p-6 sm:p-8 md:p-12 text-center shadow-xl border border-white/10">
          <h2 className="text-2xl md:text-4xl font-black text-white uppercase tracking-tighter mb-4">
            Cerchi un&apos;impresa certificata{" "}
            <span className="text-amber-500">SOA?</span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base max-w-xl mx-auto mb-7">
            Contatta la nostra direzione tecnica per gare, appalti, nuove
            costruzioni o ristrutturazioni qualificate a Terracina e in tutto il
            Lazio.
          </p>
          <Button
            size="lg"
            className="w-full sm:w-auto bg-amber-500 text-slate-950 hover:bg-amber-400 font-bold rounded-xl uppercase tracking-widest text-xs h-12 px-7"
            asChild
          >
            <Link href="/contatti" className="inline-flex items-center justify-center gap-2">
              Contatta la Direzione Tecnica <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </section>
      </div>
    </article>
  );
}
