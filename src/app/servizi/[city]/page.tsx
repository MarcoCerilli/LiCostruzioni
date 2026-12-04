import { Metadata } from "next";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  CheckCircle2,
  MapPin,
  FileText,
  Smartphone,
  ArrowRight,
  Building2,
  ArrowUpRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  getProjectsByCitySlug,
  projects,
  resolveProjectImages,
} from "@/lib/projects";

interface CityDetail {
  name: string;
  seoTitle?: string;
  desc: string;
  focus: string;
  intro: string;
  localInsights: string[];
  faqs: Array<{ q: string; a: string }>;
}

const cityContent: Record<string, CityDetail> = {
  terracina: {
    name: "Impresa Edile Terracina",
    seoTitle: "Impresa Edile Certificata SOA Terracina | L.I-Costruzioni SRL",
    desc: "L.I-Costruzioni SRL è tra le aziende certificate SOA a Terracina (LT): Attestazione SOA N. 8148/69/07 del 20/07/2026. Ristrutturazioni fronte mare, nuove costruzioni, appalti pubblici e risanamento edifici.",
    focus: "Impresa Certificata SOA & Cantieri a Terracina",
    intro:
      "Con sede legale e operativa in Via Appia Antica 22 a Terracina (LT), L.I-Costruzioni SRL è un'azienda edile certificata SOA (Attestazione N. 8148/69/07 del 20/07/2026) attiva su cantieri residenziali, commerciali, strutture ricettive e appalti pubblici.",
    localInsights: [
      "Gli edifici esposti all'ambiente marino di Terracina richiedono cicli protettivi resistenti alla salsedine, impermeabilizzazioni elastiche di terrazzi e coperture e finiture traspiranti.",
      "Nel centro storico e nelle costruzioni datate applichiamo protocolli mirati contro l'umidità di risalita capillare mediante barriere chimiche e intonaci deumidificanti macroporosi.",
    ],
    faqs: [
      {
        q: "L.I-Costruzioni SRL è tra le aziende certificate SOA a Terracina?",
        a: "Sì. L.I-Costruzioni SRL ha sede a Terracina in Via Appia Antica 22 (P.IVA 03144440595) ed è in possesso dell'Attestazione SOA ufficiale N. 8148/69/07 del 20/07/2026 per l'esecuzione di appalti pubblici e lavori qualificati.",
      },
      {
        q: "Eseguite ristrutturazioni di strutture ricettive e appartamenti fronte mare a Terracina?",
        a: "Sì, realizziamo sia nuove costruzioni hospitality sia ristrutturazioni chiavi in mano di appartamenti, terrazzi e coperture utilizzando cicli resistenti al clima marino.",
      },
      {
        q: "Come intervenite sull'umidità nei muri delle case del centro storico di Terracina?",
        a: "Effettuiamo un'analisi igrometrica preliminare e realizziamo barriere chimiche idrofobizzanti abbinate a intonaci deumidificanti certificati.",
      },
      {
        q: "Il sopralluogo tecnico a Terracina ha un costo?",
        a: "No, il sopralluogo e il computo metrico estimativo preliminare a Terracina e dintorni sono gratuiti e senza impegno.",
      },
    ],
  },
  roma: {
    name: "Cantieri a Roma",
    desc: "Specializzati in ristrutturazioni di appartamenti di pregio, impianti radianti e gestione cantieri in zone ZTL a Roma.",
    focus: "Appartamenti di Pregio & Condomini",
    intro:
      "Operiamo stabilmente su Roma per ristrutturazioni integrali di appartamenti, attici e locali commerciali, coordinando logistica di cantiere, approvvigionamenti in ambito urbano e pratiche edilizie.",
    localInsights: [
      "Nei contesti condominiali e nelle zone a traffico limitato di Roma pianifichiamo consegne e lavorazioni per ridurre al minimo i disagi e rispettare le tempistiche pattuite.",
      "Integriamo opere murarie e a secco su misura, impianti radianti a pavimento con massetti autolivellanti certificati e finiture di fascia alta.",
    ],
    faqs: [
      {
        q: "Gestite ristrutturazioni complete di appartamenti in condominio a Roma?",
        a: "Sì, seguiamo tutte le fasi chiavi in mano: demolizioni, impianti elettrici e idro-termo-sanitari certificati, opere in cartongesso, posa pavimenti e direzione tecnica diretta.",
      },
      {
        q: "Realizzate impianti di riscaldamento a pavimento e massetti termici a Roma?",
        a: "Sì, installiamo sistemi radianti ad alta efficienza abbinati a massetti alleggeriti e autolivellanti per il massimo comfort termo-acustico.",
      },
      {
        q: "Chi segue le pratiche CILA o SCIA e il coordinamento cantiere?",
        a: "Il nostro team tecnico supporta il cliente nella gestione dell'iter autorizzativo e garantisce un referente unico fino al collaudo finale.",
      },
    ],
  },
  latina: {
    name: "Ristrutturazioni Latina",
    desc: "Punto di riferimento a Latina per nuove costruzioni residenziali, cappotti termici e adeguamento energetico.",
    focus: "Efficienza Energetica & Nuove Cubature",
    intro:
      "A Latina e provincia affianchiamo privati e aziende nella realizzazione di nuove costruzioni residenziali in classe energetica A+ e nella riqualificazione termica ed esterna di edifici esistenti.",
    localInsights: [
      "Progettiamo ed eseguiamo cicli completi di isolamento termico a cappotto certificato per eliminare i ponti termici e migliorare il comfort abitativo estivo e invernale.",
      "Curiamo anche la riqualificazione di aree esterne, viali d'ingresso carrabili e pavimentazioni outdoor con materiali ad alta durabilità.",
    ],
    faqs: [
      {
        q: "Che tipo di interventi eseguite più frequentemente a Latina?",
        a: "Nuove costruzioni civili, ristrutturazioni complete di ville e appartamenti, cappotti termici certificati e rifacimento di pavimentazioni esterne.",
      },
      {
        q: "Quali materiali utilizzate per l'isolamento termico a cappotto?",
        a: "Collaboriamo con produttori certificati come Fassa Bortolo, Mapei, Kerakoll e Fischer per garantire tenuta meccanica, traspirabilità e durata nel tempo.",
      },
      {
        q: "Possiamo avere un cronoprogramma certo prima di iniziare i lavori?",
        a: "Sì, ogni cantiere parte con un computo metrico dettagliato e un cronoprogramma contrattuale con date di consegna chiare.",
      },
    ],
  },
  sabaudia: {
    name: "Edilizia Sabaudia",
    desc: "Interventi su ville unifamiliari e architettura contemporanea a Sabaudia nel rispetto dei vincoli paesaggistici.",
    focus: "Ville Unifamiliari & Vincoli Ambientali",
    intro:
      "A Sabaudia realizziamo e ristrutturiamo ville unifamiliari, porticati, logge e spazi esterni integrando soluzioni architettoniche contemporanee e attenzione rigorosa al contesto ambientale.",
    localInsights: [
      "L'area costiera e il territorio di Sabaudia richiedono particolare cura nella scelta dei materiali biocompatibili, dei serramenti e delle protezioni contro umidità e agenti marini.",
      "Coordiniamo direttamente opere strutturali, finiture di pregio, parapetti in cristallo e aree piscina con maestranze interne qualificate.",
    ],
    faqs: [
      {
        q: "Costruite nuove ville unifamiliari chiavi in mano a Sabaudia?",
        a: "Sì, seguiamo l'intero ciclo costruttivo dalla fondazione alle finiture interne ed esterne, incluse logge, porticati e sistemazioni a verde.",
      },
      {
        q: "Come vengono gestiti i vincoli ambientali e paesaggistici a Sabaudia?",
        a: "Pianifichiamo materiali, finiture e iter tecnici in piena coerenza con le prescrizioni paesaggistiche locali grazie al supporto del nostro studio tecnico.",
      },
      {
        q: "Offrite garanzia e tracciabilità sui materiali impiegati?",
        a: "Sì, forniamo schede tecniche, certificazioni degli impianti e garanzie ufficiali sui cicli applicati.",
      },
    ],
  },
  "san-felice-circeo": {
    name: "Edilizia San Felice Circeo",
    desc: "Eccellenza al San Felice Circeo nel recupero di rustici, posa di materiali naturali e residenze estive di alto profilo.",
    focus: "Posa Materiali Pregiati & Recupero Rustici",
    intro:
      "Al San Felice Circeo interveniamo su ville, rustici e residenze stagionali con opere murarie tradizionali, risanamento conservativo e posa di materiali naturali di pregio.",
    localInsights: [
      "Nei rustici e nelle abitazioni circondate dal verde del Circeo affrontiamo in modo definitivo i problemi di umidità dalle fondazioni e consolidiamo le murature storiche.",
      "Curiamo l'integrazione tra interni ed esterni con pavimentazioni in pietra, pergolati, giardini e piscine progettate per durare nel tempo.",
    ],
    faqs: [
      {
        q: "Vi occupate del recupero conservativo di rustici e casali al Circeo?",
        a: "Sì, eseguiamo consolidamenti murari, deumidificazioni definitive, rifacimento coperture e valorizzazione degli spazi esterni.",
      },
      {
        q: "È possibile programmare i lavori di ristrutturazione prima della stagione estiva?",
        a: "Sì, definiamo un cronoprogramma vincolante con aggiornamenti fotografici settimanali anche a distanza per chi non risiede stabilmente al Circeo.",
      },
      {
        q: "Realizzate anche posa di marmi, grandi formati e pietra naturale?",
        a: "Sì, disponiamo di posatori specializzati interni per materiali naturali, grandi lastre e finiture d'autore.",
      },
    ],
  },
  fondi: {
    name: "Impresa Edile Fondi",
    desc: "Costruzioni e ristrutturazioni residenziali e commerciali nell'area di Fondi e dintorni con Attestazione SOA.",
    focus: "Ristrutturazioni & Nuove Strutture",
    intro:
      "A Fondi offriamo la solidità di un General Contractor strutturato con oltre 30 anni di esperienza, maestranze dirette e Attestazione SOA per interventi residenziali, commerciali e manutenzioni straordinarie.",
    localInsights: [
      "Grazie alla vicinanza immediata con la nostra sede operativa di Terracina garantiamo sopralluoghi rapidi, logistica diretta con mezzi propri e assistenza continua in cantiere.",
      "Seguiamo ristrutturazioni complete di appartamenti, rifacimento di facciate, tetti, impermeabilizzazioni e adeguamento di locali commerciali.",
    ],
    faqs: [
      {
        q: "Quali lavori edili eseguite a Fondi e comuni limitrofi?",
        a: "Ristrutturazioni chiavi in mano di case e locali commerciali, nuove costruzioni, rifacimento tetti, cappotti termici e risanamento umidità.",
      },
      {
        q: "Avete l'Attestazione SOA per lavori di maggiore complessità a Fondi?",
        a: "Sì, L.I-Costruzioni SRL possiede l'Attestazione SOA N. 8148/69/07 del 20/07/2026 ed opera con personale regolarmente assunto e mezzi propri.",
      },
      {
        q: "Come posso richiedere un preventivo a Fondi?",
        a: "Puoi compilare il modulo contatti o scriverci su WhatsApp al +39 324 864 3886 per fissare un sopralluogo tecnico gratuito.",
      },
    ],
  },
};

const formatCityName = (slug: string): string =>
  slug
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");

export async function generateMetadata({
  params,
}: {
  params: Promise<{ city: string }>;
}): Promise<Metadata> {
  const { city: citySlug } = await params;
  const content = cityContent[citySlug];
  if (!content) return {};

  const pageTitle = content.seoTitle ?? `${content.name} | L.I-Costruzioni SRL`;

  return {
    title: pageTitle,
    description: content.desc,
    alternates: {
      canonical: `/servizi/${citySlug}`,
    },
    openGraph: {
      title: pageTitle,
      description: content.desc,
      url: `https://www.li-costruzionisrl.it/servizi/${citySlug}`,
      type: "website",
    },
  };
}

export const dynamicParams = false;

export async function generateStaticParams() {
  return Object.keys(cityContent).map((city) => ({
    city,
  }));
}

export default async function LocalServicePage({
  params,
}: {
  params: Promise<{ city: string }>;
}) {
  const { city: citySlug } = await params;
  if (!cityContent[citySlug]) notFound();

  const city = formatCityName(citySlug);
  const specificContent = cityContent[citySlug];
  const cityProjects = getProjectsByCitySlug(citySlug);
  const displayedProjects =
    cityProjects.length > 0
      ? cityProjects
      : projects.filter((p) => p.featured).slice(0, 3);
  const hasDedicatedCityProjects = cityProjects.length > 0;

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: specificContent.name,
    description: specificContent.desc,
    provider: {
      "@type": "ConstructionBusiness",
      name: "L.I-Costruzioni SRL",
      url: "https://www.li-costruzionisrl.it",
      telephone: "+39 324 864 3886",
    },
    areaServed: {
      "@type": "City",
      name: city,
    },
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: specificContent.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.a,
      },
    })),
  };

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
        name: "Servizi",
        item: "https://www.li-costruzionisrl.it/servizi",
      },
      {
        "@type": "ListItem",
        position: 3,
        name: city,
        item: `https://www.li-costruzionisrl.it/servizi/${citySlug}`,
      },
    ],
  };

  return (
    <article className="min-h-screen bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(serviceSchema).replace(/</g, "\\u003c"),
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
          __html: JSON.stringify(breadcrumbSchema).replace(/</g, "\\u003c"),
        }}
      />

      {/* Hero Section */}
      <section className="relative pt-40 pb-24 px-6 bg-slate-100 overflow-hidden border-b border-slate-200">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-[radial-gradient(circle_at_top,_var(--tw-gradient-stops))] from-amber-500/10 via-transparent to-transparent opacity-100" />

        <div className="max-w-6xl mx-auto relative z-10 text-center md:text-left">
          <Badge className="bg-amber-500 text-slate-950 mb-6 font-black uppercase tracking-widest px-4 py-1.5 text-[10px] rounded-full shadow-sm border-none">
            {specificContent.name}
          </Badge>

          <h1 className="text-4xl md:text-7xl font-black text-slate-900 mb-6 tracking-tighter uppercase leading-[0.95]">
            Costruiamo il <span className="text-amber-500">Valore</span>{" "}
            <br className="hidden md:block" />
            del tuo immobile a {city}
          </h1>

          <p className="text-lg md:text-xl text-slate-600 mb-10 max-w-2xl leading-relaxed font-medium">
            {specificContent.desc}
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <Button
              size="lg"
              className="bg-slate-900 text-white hover:bg-amber-500 hover:text-slate-950 font-bold h-12 px-7 rounded-xl uppercase text-xs tracking-widest"
              asChild
            >
              <Link href="/contatti">
                Richiedi Preventivo <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Trust Section & Specificità Territoriali */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
            <div className="lg:col-span-5">
              <span className="text-amber-600 font-black uppercase tracking-[0.3em] text-[10px] mb-4 block">
                Perché Sceglierci
              </span>
              <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-6 tracking-tighter uppercase">
                Impresa edile di <br /> riferimento a {city}
              </h2>
              <p className="text-slate-600 text-sm leading-relaxed mb-6">
                {specificContent.intro}
              </p>
              <div className="space-y-3 mb-6">
                {specificContent.localInsights.map((insight, idx) => (
                  <p key={idx} className="text-slate-500 text-sm leading-relaxed">
                    {insight}
                  </p>
                ))}
              </div>
              <div className="space-y-3">
                {[
                  `Focus: ${specificContent.focus}`,
                  "Gestione pratiche CILA/SCIA",
                  "Direzione tecnica costante",
                  "Attestazione SOA N. 8148/69/07",
                ].map((item, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-4 p-4 bg-slate-50 rounded-2xl border border-slate-100"
                  >
                    <CheckCircle2 className="text-amber-500 h-5 w-5 shrink-0" />
                    <span className="font-bold text-slate-700 text-[11px] uppercase tracking-wider">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                {
                  icon: MapPin,
                  t: "Sopralluogo",
                  d: `Analisi tecnica e rilievo metrico gratuito a ${city}.`,
                },
                {
                  icon: FileText,
                  t: "Trasparenza",
                  d: "Computo metrico estimativo analitico senza sorprese.",
                },
                {
                  icon: Building2,
                  t: "Cantiere",
                  d: "Sviluppo lavori con personale diretto e pulizia costante.",
                },
                {
                  icon: Smartphone,
                  t: "Feedback",
                  d: "Referente diretto e aggiornamenti costanti sull'avanzamento.",
                },
              ].map((card, i) => (
                <Card
                  key={i}
                  className="border-slate-100 shadow-sm hover:shadow-xl transition-all duration-500 group rounded-[2rem] p-4"
                >
                  <CardHeader className="pb-2">
                    <div className="h-12 w-12 rounded-xl bg-slate-900 flex items-center justify-center mb-4 group-hover:bg-amber-500 transition-colors">
                      <card.icon className="h-6 w-6 text-amber-500 group-hover:text-slate-900" />
                    </div>
                    <CardTitle className="text-lg font-black uppercase text-slate-900">
                      {card.t}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="text-slate-500 text-sm">
                    {card.d}
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Cantieri Reali in Zona */}
      <section className="py-20 px-6 bg-slate-50 border-y border-slate-200/80">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div>
              <span className="text-amber-600 font-black uppercase tracking-[0.25em] text-[10px] mb-2 block">
                {hasDedicatedCityProjects
                  ? `Cantieri Realizzati a ${city}`
                  : "Opere di Riferimento nel Lazio"}
              </span>
              <h2 className="text-2xl md:text-4xl font-black text-slate-900 uppercase tracking-tighter">
                {hasDedicatedCityProjects
                  ? `I Nostri Lavori a ${city}`
                  : `Standard Operativo per ${city}`}
              </h2>
            </div>
            <Link
              href="/progetti"
              className="text-xs font-black uppercase tracking-widest text-slate-900 hover:text-amber-600 flex items-center gap-1.5"
            >
              Vedi Tutto il Portfolio <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {displayedProjects.map((project) => {
              const imgs = resolveProjectImages(project);
              const cover = imgs[0]?.imageUrl || project.featuredImage || "/progetti/terracina-sala-hd.jpg";
              return (
                <Link
                  key={project.id}
                  href={`/progetti/${project.slug}`}
                  className="group bg-white rounded-3xl overflow-hidden border border-slate-200/80 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col"
                >
                  <div className="relative aspect-[4/3] bg-slate-950 overflow-hidden">
                    <Image
                      src={cover}
                      alt={`${project.title} - ${project.city} L.I-Costruzioni`}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute top-4 right-4 h-9 w-9 rounded-full bg-slate-950/70 text-white flex items-center justify-center group-hover:bg-amber-500 group-hover:text-slate-950 transition-colors">
                      <ArrowUpRight className="h-4 w-4" />
                    </div>
                  </div>
                  <div className="p-6 flex-1 flex flex-col">
                    <span className="text-[10px] font-black uppercase tracking-widest text-amber-600 mb-2">
                      {project.type}
                    </span>
                    <h3 className="text-lg font-black text-slate-900 uppercase tracking-tight mb-2 group-hover:text-amber-600 transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-slate-500 text-xs leading-relaxed line-clamp-2">
                      {project.summary}
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* FAQ Locali */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <span className="text-amber-600 font-black uppercase tracking-[0.25em] text-[10px] mb-2 block">
              Domande Frequenti • {city}
            </span>
            <h2 className="text-2xl md:text-4xl font-black text-slate-900 uppercase tracking-tighter">
              Chiarimenti per il tuo Cantiere a {city}
            </h2>
          </div>

          <div className="space-y-4">
            {specificContent.faqs.map((faq, idx) => (
              <div
                key={idx}
                className="p-6 rounded-2xl bg-slate-50 border border-slate-100"
              >
                <h3 className="text-sm font-black text-slate-900 uppercase tracking-tight mb-2">
                  {faq.q}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SEZIONE ALTRE LOCALITÀ */}
      <section className="py-16 px-6 bg-slate-50 border-t border-slate-200">
        <div className="max-w-6xl mx-auto text-center md:text-left">
          <h2 className="text-xl font-black text-slate-900 uppercase tracking-tighter mb-8 italic">
            Operatività nel Lazio
          </h2>
          <div className="flex flex-wrap gap-3 justify-center md:justify-start">
            {Object.entries(cityContent).map(([slug, content]) => (
              <Link
                key={slug}
                href={`/servizi/${slug}`}
                className={`px-6 py-3 rounded-full border-2 font-bold text-[10px] uppercase tracking-widest transition-all ${
                  slug === citySlug
                    ? "border-amber-500 text-amber-600 bg-white shadow-sm"
                    : "border-slate-200 text-slate-500 hover:border-amber-500 hover:text-amber-500 bg-transparent"
                }`}
              >
                {content.name}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Final Section */}
      <section className="py-20 px-6 bg-slate-200 relative">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-3xl p-8 md:p-12 text-center shadow-xl border-b-4 border-b-amber-500">
            <h2 className="text-2xl md:text-4xl font-black text-slate-950 mb-4 tracking-tighter uppercase">
              Iniziamo il tuo progetto <br /> a{" "}
              <span className="text-amber-500">{city}</span>
            </h2>
            <div className="flex flex-col sm:flex-row justify-center gap-4 mt-8">
              <Button
                size="lg"
                className="bg-slate-950 text-white hover:bg-amber-500 hover:text-slate-950 font-bold h-12 px-8 rounded-xl transition-all shadow-md uppercase text-xs tracking-widest"
                asChild
              >
                <Link href="/contatti">Parla con Luca o Jessica</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </article>
  );
}
