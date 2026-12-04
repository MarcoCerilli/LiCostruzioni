import { MetadataRoute } from "next";
import { projects } from "@/lib/projects";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://www.li-costruzionisrl.it";
  const now = new Date();

  const cities = [
    "terracina",
    "latina",
    "roma",
    "sabaudia",
    "san-felice-circeo",
    "fondi",
  ];

  // 1. Pagine Istituzionali
  const staticRoutes = [
    "",
    "/certificazione-soa",
    "/servizi",
    "/progetti",
    "/contatti",
    "/chi-siamo",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: route === "" ? 1.0 : route === "/certificazione-soa" ? 0.95 : 0.9,
  }));

  // 2. Pagine SEO Locali (/servizi/[city])
  const cityRoutes = cities.map((city) => ({
    url: `${baseUrl}/servizi/${city}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: 0.85,
  }));

  // 3. Case Study Progetti (/progetti/[slug])
  const projectRoutes = projects.map((project) => ({
    url: `${baseUrl}/progetti/${project.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  // 4. Informative Legali
  const legalRoutes = ["/privacy", "/cookies"].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: now,
    changeFrequency: "yearly" as const,
    priority: 0.3,
  }));

  return [...staticRoutes, ...cityRoutes, ...projectRoutes, ...legalRoutes];
}
