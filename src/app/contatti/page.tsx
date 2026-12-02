import { Metadata } from "next";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { ContactForm } from "@/components/ContactForm";
import { Mail, MapPin, Phone, Clock } from "lucide-react";

export const metadata: Metadata = {
  title: "Contatti e Richiesta Sopralluogo Gratuito",
  description:
    "Contatta L.I-Costruzioni SRL per un sopralluogo tecnico gratuito e preventivo analitico a Terracina, Latina, Roma e nel Lazio. Sede in Via Appia Antica 22, Terracina (LT).",
  alternates: {
    canonical: "/contatti",
  },
  openGraph: {
    title: "Contatti & Sopralluoghi Gratuiti | L.I-Costruzioni SRL",
    description:
      "Richiedi una consulenza tecnica o un preventivo per ristrutturazioni e nuove costruzioni nel Lazio.",
    url: "https://www.li-costruzionisrl.it/contatti",
    type: "website",
  },
};

export default function ContactsPage() {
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
        name: "Contatti",
        item: "https://www.li-costruzionisrl.it/contatti",
      },
    ],
  };

  return (
    <div className="pt-32 pb-24 px-6 min-h-screen bg-slate-50/50">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbSchema).replace(/</g, "\\u003c"),
        }}
      />

      <div className="max-w-7xl mx-auto">
        <header className="text-center mb-20">
          <span className="text-amber-700 font-black uppercase tracking-[0.3em] text-[10px] mb-4 block">
            Sopralluoghi Gratuiti
          </span>
          <h1 className="text-4xl md:text-6xl font-black mb-6 text-slate-900 tracking-tighter">
            Iniziamo il tuo <span className="text-amber-600">Progetto</span>
          </h1>
          <p className="text-slate-600 max-w-2xl mx-auto text-lg leading-relaxed">
            Hai in mente una ristrutturazione o una nuova costruzione? Il nostro
            team tecnico è a tua disposizione per una consulenza personalizzata.
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          <div className="space-y-10">
            <section aria-labelledby="sede-info">
              <h2
                id="sede-info"
                className="text-2xl font-black text-slate-900 mb-8 flex items-center gap-3 italic"
              >
                Sede Operativa
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  {
                    icon: MapPin,
                    label: "Dove Siamo",
                    value: "Via Appia Antica 22, Terracina (LT)",
                  },
                  {
                    icon: Phone,
                    label: "Pronto Intervento",
                    value: "+39 324 864 3886",
                    href: "tel:+393248643886",
                  },
                  {
                    icon: Mail,
                    label: "Scrivici",
                    value: "licostruzioni.luca@gmail.com",
                    href: "mailto:licostruzioni.luca@gmail.com",
                  },
                  {
                    icon: Clock,
                    label: "Orario Uffici",
                    value: "Lun-Ven: 08:30 - 18:30",
                  },
                ].map((item, idx) => (
                  <Card
                    key={idx}
                    className="bg-white border border-slate-200 shadow-sm hover:shadow-md transition-shadow"
                  >
                    <CardHeader className="flex flex-row items-center gap-3 pb-2 space-y-0">
                      <div
                        className="p-2 bg-amber-500/10 rounded-lg text-amber-700"
                        aria-hidden="true"
                      >
                        <item.icon className="h-4 w-4" />
                      </div>
                      <span className="font-bold text-[10px] uppercase tracking-widest text-slate-500">
                        {item.label}
                      </span>
                    </CardHeader>
                    <CardContent>
                      {item.href ? (
                        <a
                          href={item.href}
                          className="text-slate-900 font-bold text-sm tracking-tight hover:text-amber-600 transition-colors"
                        >
                          {item.value}
                        </a>
                      ) : (
                        <p className="text-slate-900 font-bold text-sm tracking-tight">
                          {item.value}
                        </p>
                      )}
                    </CardContent>
                  </Card>
                ))}
              </div>
            </section>

            {/* MAPPA EMBED REALE */}
            <div className="h-[350px] rounded-[2.5rem] overflow-hidden shadow-2xl border-4 border-white group bg-slate-200">
              <iframe
                title="Mappa della sede L.I-Costruzioni a Terracina"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2994.4447432431!2d13.245!3d41.285!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x13253272e50587d1%3A0x6d9f5835a16d034!2sVia%20Appia%20Antica%2C%2022%2C%2004019%20Terracina%20LT!5e0!3m2!1sit!2sit!4v1710000000000!5m2!1sit!2sit"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="grayscale group-hover:grayscale-0 transition-all duration-700"
              />
            </div>
          </div>

          <section className="relative" aria-labelledby="form-title">
            <div
              className="absolute -inset-4 bg-amber-500/5 rounded-[3rem] blur-2xl -z-10"
              aria-hidden="true"
            />
            <ContactForm />
          </section>
        </div>
      </div>
    </div>
  );
}
