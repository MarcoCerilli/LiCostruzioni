"use client";

import { PlaceHolderImages } from "@/lib/placeholder-images";
import Image from "next/image";
import { useEffect, useState } from "react";

export function AboutSlider() {
  const sliderImages = PlaceHolderImages.filter((img) =>
    [
      "cantiere-roma-1",
      "appartamento-itri-1",
      "project-terracina-1",
      "storia-azienda",
    ].includes(img.id),
  );
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % sliderImages.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [sliderImages.length]);

  return (
    <div className="relative group">
      <div className="relative aspect-square md:aspect-video lg:aspect-square rounded-3xl overflow-hidden shadow-2xl border-4 border-slate-100 bg-slate-200">
        {sliderImages.map((img, index) => (
          <div
            key={`${img.id}-${index}`}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              index === currentIndex ? "opacity-100 z-10" : "opacity-0 z-0"
            }`}
          >
            <Image
              src={img.imageUrl}
              alt={img.description || "L.I-Costruzioni: Cantieri e Opere d'eccellenza nel Lazio"}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
          </div>
        ))}

        {/* Overlay con citazione e indicatori */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/20 to-transparent flex flex-col justify-end p-8 z-20">
          <p className="text-white font-bold italic text-base md:text-lg drop-shadow-md mb-4 leading-snug">
            &ldquo;L&apos;ingegneria del costruire, la passione del creare.&rdquo;
          </p>

          <div className="flex gap-2" aria-hidden="true">
            {sliderImages.map((_, i) => (
              <div
                key={i}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  i === currentIndex ? "w-8 bg-amber-500" : "w-2 bg-white/50"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
