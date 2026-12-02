"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { LayoutGrid, Maximize2, Building2, ArrowRight } from "lucide-react";
import {
  PROJECT_CATEGORIES,
  ProjectCategoryGroup,
  projects,
  resolveProjectImages,
} from "@/lib/projects";

import Lightbox from "yet-another-react-lightbox";
import Zoom from "yet-another-react-lightbox/plugins/zoom";
import "yet-another-react-lightbox/styles.css";

export function ProjectsGrid() {
  const [filter, setFilter] = useState<"Tutti" | ProjectCategoryGroup>("Tutti");
  const [open, setOpen] = useState(false);
  const [slides, setSlides] = useState<{ src: string }[]>([]);

  const filteredProjects =
    filter === "Tutti"
      ? projects
      : projects.filter((p) => p.categoryGroup === filter);

  return (
    <>
      {/* Filtri per Categoria */}
      <nav
        className="flex flex-wrap justify-center gap-2 mb-12"
        aria-label="Filtra progetti per categoria"
      >
        {PROJECT_CATEGORIES.map((category) => (
          <button
            key={category}
            type="button"
            aria-pressed={filter === category}
            onClick={() => setFilter(category)}
            className={`px-6 py-2 rounded-full text-xs font-black uppercase tracking-widest transition-all duration-300 border-2 ${
              filter === category
                ? "bg-slate-900 border-slate-900 text-amber-500 shadow-lg scale-105"
                : "bg-white border-slate-200 text-slate-500 hover:border-amber-500 hover:text-amber-600"
            }`}
          >
            {category}
          </button>
        ))}
      </nav>

      {/* Griglia Progetti */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredProjects.map((project, index) => {
          const projectImages = resolveProjectImages(project);
          const mainImage = projectImages[0];

          return (
            <Card
              key={project.id}
              className="group overflow-hidden bg-white border-none shadow-md hover:shadow-2xl transition-all duration-500 rounded-[2rem] flex flex-col"
            >
              <button
                type="button"
                onClick={() => {
                  if (!projectImages.length) return;
                  setSlides(
                    projectImages.map((img) => ({ src: img.imageUrl })),
                  );
                  setOpen(true);
                }}
                aria-label={`Apri galleria fotografica: ${project.title}`}
                className="relative aspect-[4/5] w-full overflow-hidden bg-slate-950 text-left cursor-pointer block"
              >
                {mainImage && (
                  <Image
                    src={mainImage.imageUrl}
                    alt={`${project.title} - ${project.city} - L.I-Costruzioni General Contractor`}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    priority={index < 3}
                    className="object-cover object-center contrast-[1.04] brightness-[1.02] transition-transform duration-700 group-hover:scale-105"
                  />
                )}

                {/* Badge Tipologia */}
                <div className="absolute top-6 left-6 z-20">
                  <Badge className="bg-slate-950/80 backdrop-blur-md text-white border border-white/15 font-black text-[10px] uppercase tracking-wider px-3 py-1.5 flex items-center gap-1.5 shadow-md">
                    <Building2 className="w-3 h-3 text-amber-500" />
                    {project.type}
                  </Badge>
                </div>

                {/* Badge Conteggio Foto */}
                {projectImages.length > 1 && (
                  <div className="absolute top-6 right-6 z-20 bg-amber-500 text-slate-950 text-[10px] font-black px-3 py-1 rounded-full shadow-lg">
                    {projectImages.length} FOTO
                  </div>
                )}

                {/* Overlay Hover Icona */}
                <div className="absolute inset-0 bg-slate-950/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center z-20">
                  <div className="bg-white/20 backdrop-blur-md p-4 rounded-full border border-white/30 transform scale-75 group-hover:scale-100 transition-transform duration-500">
                    <Maximize2 className="text-white w-6 h-6" />
                  </div>
                </div>
              </button>

              <CardContent className="p-8 flex-1 flex flex-col">
                <span className="text-[10px] font-black text-amber-600 uppercase tracking-[0.2em] mb-2 block">
                  {project.categoryGroup}
                </span>
                <h2 className="text-xl font-black text-slate-900 leading-tight mb-3 group-hover:text-amber-600 transition-colors">
                  <Link href={`/progetti/${project.slug}`}>{project.title}</Link>
                </h2>
                <p className="text-slate-500 text-xs leading-relaxed mb-5 line-clamp-2">
                  {project.summary}
                </p>
                <div className="mt-auto pt-4 border-t border-slate-100 flex items-center justify-between">
                  <Link
                    href={`/progetti/${project.slug}`}
                    className="inline-flex items-center gap-1.5 text-[11px] font-black uppercase tracking-widest text-slate-900 hover:text-amber-600 transition-colors"
                  >
                    Dettaglio Opera <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                  <button
                    type="button"
                    onClick={() => {
                      if (!projectImages.length) return;
                      setSlides(
                        projectImages.map((img) => ({ src: img.imageUrl })),
                      );
                      setOpen(true);
                    }}
                    className="text-[10px] font-bold uppercase tracking-wider text-slate-600 hover:text-slate-900 transition-colors"
                  >
                    Galleria
                  </button>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {filteredProjects.length === 0 && (
        <div className="text-center py-24">
          <LayoutGrid className="mx-auto h-12 w-12 text-slate-200 mb-4" />
          <p className="text-slate-400 font-bold uppercase tracking-widest">
            Nessun progetto trovato per questa categoria.
          </p>
        </div>
      )}

      <Lightbox
        open={open}
        close={() => setOpen(false)}
        slides={slides}
        plugins={[Zoom]}
        animation={{ fade: 300, swipe: 500 }}
      />
    </>
  );
}
