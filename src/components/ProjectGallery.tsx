"use client";

import { useState } from "react";
import Image from "next/image";
import { Maximize2 } from "lucide-react";
import Lightbox from "yet-another-react-lightbox";
import Zoom from "yet-another-react-lightbox/plugins/zoom";
import "yet-another-react-lightbox/styles.css";

interface GalleryImage {
  id: string;
  imageUrl: string;
  description: string;
}

export function ProjectGallery({
  images,
  projectTitle,
}: {
  images: GalleryImage[];
  projectTitle: string;
}) {
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);

  if (images.length === 0) return null;

  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {images.map((img, idx) => (
          <button
            key={img.id}
            type="button"
            onClick={() => {
              setIndex(idx);
              setOpen(true);
            }}
            className="group relative aspect-[4/3] rounded-2xl overflow-hidden bg-slate-900 shadow-md hover:shadow-xl transition-all cursor-pointer text-left"
            aria-label={`Ingrandisci immagine ${idx + 1} di ${projectTitle}`}
          >
            <Image
              src={img.imageUrl}
              alt={img.description || `${projectTitle} - foto ${idx + 1}`}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-slate-950/35 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
              <div className="bg-white/20 backdrop-blur-md p-3 rounded-full border border-white/30">
                <Maximize2 className="text-white w-5 h-5" />
              </div>
            </div>
          </button>
        ))}
      </div>

      <Lightbox
        open={open}
        close={() => setOpen(false)}
        index={index}
        slides={images.map((img) => ({ src: img.imageUrl }))}
        plugins={[Zoom]}
        animation={{ fade: 300, swipe: 500 }}
      />
    </>
  );
}
