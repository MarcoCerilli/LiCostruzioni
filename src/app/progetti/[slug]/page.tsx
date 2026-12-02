import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  MapPin,
  ShieldCheck,
  Wrench,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ProjectGallery } from "@/components/ProjectGallery";
import {
  getProjectBySlug,
  projects,
  resolveProjectImages,
} from "@/lib/projects";

export const dynamicParams = false;

export async function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return {};

  const resolvedImages = resolveProjectImages(project);
  const ogImage =
    project.featuredImage ||
    resolvedImages[0]?.imageUrl ||
    "/impresa-edile-costruzioni-lazio.jpg";

  return {
    title: `${project.title} (${project.city})`,
    description: `${project.summary} Intervento eseguito da L.I-Costruzioni SRL a ${project.city}.`,
    alternates: {
      canonical: `/progetti/${project.slug}`,
    },
    openGraph: {
      title: `${project.title} | L.I-Costruzioni SRL`,
      description: project.summary,
      url: `https://www.li-costruzionisrl.it/progetti/${project.slug}`,
      type: "article",
      images: [
        {
          url: ogImage,
          alt: `${project.title} - ${project.city}`,
        },
      ],
    },
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const galleryImages = resolveProjectImages(project);
  const coverImage =
    project.featuredImage ||
    galleryImages[0]?.imageUrl ||
    "/progetti/terracina-sala-hd.jpg";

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
      {
        "@type": "ListItem",
        position: 3,
        name: project.title,
        item: `https://www.li-costruzionisrl.it/progetti/${project.slug}`,
      },
    ],
  };

  return (
    <article className="pt-32 pb-24 px-6 min-h-screen bg-slate-50/40">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbSchema).replace(/</g, "\\u003c"),
        }}
      />

      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <Link
            href="/progetti"
            className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest text-slate-500 hover:text-amber-600 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Torna al Portfolio
          </Link>
        </div>

        {/* Header Case Study */}
        <header className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center mb-16">
          <div className="lg:col-span-6 space-y-5">
            <div className="flex flex-wrap items-center gap-2.5">
              <Badge className="bg-amber-500 text-slate-950 font-black text-[10px] uppercase tracking-widest px-3.5 py-1 border-none">
                {project.type}
              </Badge>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-900 text-white text-[10px] font-bold uppercase tracking-wider">
                <MapPin className="w-3 h-3 text-amber-400" />
                {project.city}
              </span>
            </div>

            <h1 className="text-3xl md:text-5xl font-black text-slate-900 tracking-tighter uppercase leading-tight">
              {project.title}
            </h1>

            <p className="text-slate-600 text-base md:text-lg leading-relaxed">
              {project.summary}
            </p>

            <div className="flex flex-wrap gap-3 pt-2">
              <Button
                size="lg"
                className="bg-slate-900 text-white hover:bg-amber-500 hover:text-slate-950 font-black rounded-xl uppercase tracking-widest text-xs h-12 px-7"
                asChild
              >
                <Link href="/contatti" className="flex items-center gap-2">
                  Richiedi un Intervento Simile <ArrowRight className="w-4 h-4" />
                </Link>
              </Button>

              {project.citySlug && (
                <Button
                  variant="outline"
                  size="lg"
                  className="border-slate-300 text-slate-700 hover:border-slate-900 rounded-xl uppercase tracking-widest text-xs h-12 px-6"
                  asChild
                >
                  <Link href={`/servizi/${project.citySlug}`}>
                    Servizi a {project.city}
                  </Link>
                </Button>
              )}
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative aspect-[4/3] rounded-[2rem] overflow-hidden shadow-2xl border-4 border-white bg-slate-900">
              <Image
                src={coverImage}
                alt={`${project.title} - ${project.city} - L.I-Costruzioni`}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                priority
                className="object-cover"
              />
            </div>
          </div>
        </header>

        {/* Sfida & Soluzione */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-14">
          <div className="bg-white p-8 rounded-3xl border border-slate-200/80 shadow-sm space-y-3">
            <span className="text-[10px] font-black uppercase tracking-[0.25em] text-amber-600 block">
              Contesto & Esigenza
            </span>
            <h2 className="text-xl font-black text-slate-900 uppercase tracking-tight">
              La Sfida Tecnica
            </h2>
            <p className="text-slate-600 text-sm leading-relaxed">
              {project.challenge}
            </p>
          </div>

          <div className="bg-slate-950 text-white p-8 rounded-3xl border border-white/10 shadow-xl space-y-3">
            <span className="text-[10px] font-black uppercase tracking-[0.25em] text-amber-400 block">
              Metodo L.I-Costruzioni
            </span>
            <h2 className="text-xl font-black text-white uppercase tracking-tight">
              Soluzione Eseguita
            </h2>
            <p className="text-slate-300 text-sm leading-relaxed">
              {project.solution}
            </p>
          </div>
        </section>

        {/* Lavorazioni & Materiali Certificati */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-16">
          <div className="lg:col-span-7 bg-white p-8 rounded-3xl border border-slate-200/80 shadow-sm">
            <h2 className="text-lg font-black text-slate-900 uppercase tracking-tight mb-5 flex items-center gap-2">
              <Wrench className="w-5 h-5 text-amber-500" />
              Lavorazioni Principali
            </h2>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {project.deliverables.map((item, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2.5 p-3.5 rounded-2xl bg-slate-50 border border-slate-100"
                >
                  <CheckCircle2 className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                  <span className="text-xs font-bold text-slate-700 leading-snug">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5 bg-white p-8 rounded-3xl border border-slate-200/80 shadow-sm flex flex-col justify-between">
            <div>
              <h2 className="text-lg font-black text-slate-900 uppercase tracking-tight mb-5 flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-amber-500" />
                Partner & Garanzie
              </h2>
              <div className="flex flex-wrap gap-2 mb-6">
                {project.materials.map((brand) => (
                  <span
                    key={brand}
                    className="px-3.5 py-1.5 rounded-full bg-slate-900 text-white text-[11px] font-black uppercase tracking-wider"
                  >
                    {brand}
                  </span>
                ))}
              </div>
            </div>
            <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/20">
              <p className="text-[11px] font-black uppercase tracking-wider text-amber-700">
                Attestazione SOA N. 8148/69/07
              </p>
              <p className="text-xs text-slate-600 mt-1">
                Esecuzione con maestranze interne, mezzi propri e direzione
                tecnica diretta.
              </p>
            </div>
          </div>
        </section>

        {/* Galleria Fotografica Completa */}
        <section className="mb-16">
          <div className="mb-8">
            <span className="text-amber-600 font-black uppercase tracking-[0.25em] text-[10px] mb-2 block">
              Documentazione Fotografica
            </span>
            <h2 className="text-2xl md:text-3xl font-black text-slate-900 uppercase tracking-tight">
              Galleria del Cantiere
            </h2>
          </div>
          <ProjectGallery images={galleryImages} projectTitle={project.title} />
        </section>

        {/* CTA Finale */}
        <section className="bg-slate-950 rounded-[2.5rem] p-10 md:p-14 text-center shadow-2xl border border-white/10">
          <h2 className="text-2xl md:text-4xl font-black text-white uppercase tracking-tighter mb-4">
            Vuoi realizzare un&apos;opera simile?
          </h2>
          <p className="text-slate-400 text-sm sm:text-base max-w-xl mx-auto mb-8">
            Prenota un sopralluogo tecnico gratuito con la nostra direzione
            lavori per valutare tempi, materiali e computo estimativo.
          </p>
          <Button
            size="lg"
            className="bg-amber-500 text-slate-950 hover:bg-amber-400 font-black rounded-xl uppercase tracking-widest text-xs h-14 px-9"
            asChild
          >
            <Link href="/contatti" className="inline-flex items-center gap-2">
              Richiedi Sopralluogo Gratuito <ArrowRight className="w-4 h-4" />
            </Link>
          </Button>
        </section>
      </div>
    </article>
  );
}
