import { ImagePlaceholder, PlaceHolderImages } from "@/lib/placeholder-images";

export type ProjectCategoryGroup =
  | "Nuove Costruzioni"
  | "Ristrutturazioni"
  | "Innovazione Energetica"
  | "Edilizia Commerciale";

export interface ProjectItem {
  id: number;
  slug: string;
  title: string;
  city: string;
  citySlug?: "terracina" | "roma" | "latina" | "sabaudia" | "san-felice-circeo" | "fondi";
  type: string;
  categoryGroup: ProjectCategoryGroup;
  scope: string;
  summary: string;
  challenge: string;
  solution: string;
  deliverables: string[];
  materials: string[];
  images: string[];
  featured?: boolean;
  featuredImage?: string;
}

export const PROJECT_CATEGORIES: Array<"Tutti" | ProjectCategoryGroup> = [
  "Tutti",
  "Nuove Costruzioni",
  "Ristrutturazioni",
  "Innovazione Energetica",
  "Edilizia Commerciale",
];

export const projects: ProjectItem[] = [
  {
    id: 1,
    slug: "sistemi-radianti-roma",
    title: "Sistemi Radianti & Nuove Costruzioni",
    city: "Roma",
    citySlug: "roma",
    type: "Innovazione Energetica",
    categoryGroup: "Innovazione Energetica",
    scope: "Impianti Speciali",
    summary:
      "Impiantistica radiante a pavimento ad altissima efficienza e isolamento termo-acustico certificato.",
    challenge:
      "Garantire comfort termico uniforme e abbattimento acustico tra i piani in un cantiere residenziale a Roma, ottimizzando i tempi di posa dei massetti.",
    solution:
      "Realizzazione di sottofondi alleggeriti per la predisposizione degli impianti, posa di pannelli isolanti ad alta densità, serpentina radiante ad alta efficienza e getto di massetto autolivellante termico certificato.",
    deliverables: [
      "Massetto alleggerito e predisposizione impianti",
      "Impianto radiante a pavimento multizona",
      "Isolamento termo-acustico certificato",
      "Massetto autolivellante ad alta conducibilità",
    ],
    materials: ["Mapei", "Kerakoll", "Gyproc"],
    images: ["radiante-roma-3", "radiante-roma-2", "radiante-roma-1"],
    featured: true,
    featuredImage: "/progetti/radiante-roma-hd.jpg",
  },
  {
    id: 2,
    slug: "struttura-ricettiva-terracina",
    title: "Struttura Ricettiva Fronte Mare",
    city: "Terracina",
    citySlug: "terracina",
    type: "Nuova Costruzione",
    categoryGroup: "Nuove Costruzioni",
    scope: "Opere Civili & Hospitality",
    summary:
      "Realizzazione d'avanguardia con soffitto acustico a onde dinamiche, vetrate panoramiche fronte mare e finiture di pregio.",
    challenge:
      "Edificare e rifinire una struttura ricettiva e sala ristorante esposta all'ambiente marino di Terracina, coniugando resistenza alla salsedine, acustica controllata e impatto architettonico.",
    solution:
      "Gestione integrale in formula General Contractor: opere strutturali, facciate e sistemazioni esterne, controsoffitti acustici sagomati, grandi vetrate panoramiche e finiture hospitality su misura.",
    deliverables: [
      "Opere strutturali civili e fondazioni",
      "Soffitto acustico architettonico su misura",
      "Vetrate panoramiche e sistemazioni esterne",
      "Finiture complete chiavi in mano",
    ],
    materials: ["Mapei", "Fassa Bortolo", "Gyproc", "Fischer"],
    images: [
      "project-terracina-3",
      "project-terracina-2",
      "project-terracina-1",
      "project-terracina-4",
      "project-terracina-5",
      "project-terracina-6",
      "project-terracina-7",
      "project-terracina-8",
      "project-terracina-9",
      "project-terracina-10",
      "project-terracina-11",
      "project-terracina-12",
      "project-terracina-13",
      "project-terracina-14",
    ],
    featured: true,
    featuredImage: "/progetti/terracina-sala-hd.jpg",
  },
  {
    id: 3,
    slug: "cappotto-termico-latina",
    title: "Efficientamento Energetico & Cappotto Termico",
    city: "Latina",
    citySlug: "latina",
    type: "Sostenibilità Ambientale",
    categoryGroup: "Innovazione Energetica",
    scope: "Riqualificazione Energetica",
    summary:
      "Sistema di isolamento termico a cappotto ad alte prestazioni per l'abbattimento dei ponti termici e dei consumi.",
    challenge:
      "Ridurre le dispersioni termiche dell'involucro edilizio e risolvere condensa superficiale e ponti termici su un edificio esistente nell'area di Latina.",
    solution:
      "Ciclo completo di isolamento a cappotto certificato con tassellatura meccanica controllata, rasatura armata con rete in fibra di vetro e finitura protettiva traspirante.",
    deliverables: [
      "Preparazione e regolarizzazione supporti esterni",
      "Posa pannelli isolanti e tassellatura certificata",
      "Rasatura armata antilesione",
      "Finitura protettiva ad alta durabilità",
    ],
    materials: ["Fassa Bortolo", "Mapei", "Fischer"],
    images: ["project-latina-1", "project-latina-2"],
  },
  {
    id: 4,
    slug: "rifacimento-tetto-terracina",
    title: "Rifacimento Tetto & Impermeabilizzazione",
    city: "Terracina",
    citySlug: "terracina",
    type: "Ristrutturazione Strutturale",
    categoryGroup: "Ristrutturazioni",
    scope: "Coperture & Impermeabilizzazioni",
    summary:
      "Intervento completo di risanamento copertura con pacchetto isolante, barriera vapore e impermeabilizzazione certificata.",
    challenge:
      "Eliminare infiltrazioni d'acqua e degrado della stratigrafia esistente su una copertura esposta a forti escursioni termiche e venti marini.",
    solution:
      "Rimozione completa degli strati ammalorati, ripristino delle pendenze, posa di strato termoisolante ad alta resistenza a compressione, doppia membrana impermeabile e lattonerie dedicate.",
    deliverables: [
      "Demolizione selettiva e smaltimento strati esistenti",
      "Massetto delle pendenze e barriera al vapore",
      "Pacchetto isolante termico in copertura",
      "Impermeabilizzazione multistrato e lattonerie",
    ],
    materials: ["Mapei", "Kerakoll", "Fischer"],
    images: [
      "terracina-1",
      "terracina-2",
      "terracina-3",
      "terracina-4",
      "terracina-5",
    ],
  },
  {
    id: 5,
    slug: "villa-unifamiliare-sabaudia",
    title: "Villa Unifamiliare con Porticato",
    city: "Sabaudia",
    citySlug: "sabaudia",
    type: "Nuova Costruzione",
    categoryGroup: "Nuove Costruzioni",
    scope: "Design Esclusivo",
    summary:
      "Porticato e loggia con archi moderni vista mare, parapetti in cristallo e materiali biocompatibili.",
    challenge:
      "Realizzare una residenza unifamiliare di rappresentanza a Sabaudia nel pieno rispetto dell'armonia architettonica locale e dei vincoli ambientali.",
    solution:
      "Esecuzione integrale con maestranze interne: strutture portanti, porticati ad arco dal taglio contemporaneo, parapetti in cristallo stratificato, piscina integrata e finiture biocompatibili.",
    deliverables: [
      "Nuova costruzione residenziale completa",
      "Porticati ad arco e logge panoramiche",
      "Parapetti in cristallo e sistemazioni esterne",
      "Area piscina e finiture di pregio",
    ],
    materials: ["Kerakoll", "Mapei", "Fassa Bortolo"],
    images: ["project-sabaudia-1", "project-sabaudia-2", "project-sabaudia-3"],
    featured: true,
    featuredImage: "/progetti/sabaudia-porticato-hd.jpg",
  },
  {
    id: 6,
    slug: "recupero-rustico-san-felice-circeo",
    title: "Recupero Rustico & Opere Murarie",
    city: "San Felice Circeo",
    citySlug: "san-felice-circeo",
    type: "Recupero Conservativo",
    categoryGroup: "Ristrutturazioni",
    scope: "Recupero & Pietra Naturale",
    summary:
      "Risanamento conservativo e valorizzazione di un immobile rurale con opere murarie tradizionali, giardino e piscina.",
    challenge:
      "Recuperare le murature storiche preservando il carattere del rustico al Circeo, risolvendo l'umidità di risalita e dotando la villa di comfort contemporanei.",
    solution:
      "Consolidamento delle murature, cicli deumidificanti macroporosi traspiranti, posa di materiali naturali interni ed esterni e riqualificazione completa dell'area giardino e piscina.",
    deliverables: [
      "Consolidamento e risanamento murature esistenti",
      "Intonaci deumidificanti traspiranti",
      "Posa pavimentazioni e rivestimenti naturali",
      "Sistemazione esterna con piscina",
    ],
    materials: ["Kerakoll", "Mapei", "Fassa Bortolo"],
    images: [
      "project-sanfelice-1",
      "project-sanfelice-2",
      "project-sanfelice-3",
    ],
  },
  {
    id: 7,
    slug: "design-restaurant-lounge-frosinone",
    title: "Ristrutturazione Ristorante & Locale Commerciale",
    city: "Frosinone",
    type: "Edilizia Commerciale",
    categoryGroup: "Edilizia Commerciale",
    scope: "Commerciale & Hospitality",
    summary:
      "Trasformazione integrale da cantiere grezzo a locale di design con travi curve a soffitto, terrazzo veneziano e illuminazione scenografica.",
    challenge:
      "Convertire uno spazio commerciale allo stato grezzo in un ristorante lounge di alto profilo rispettando un cronoprogramma serrato per l'apertura.",
    solution:
      "Direzione unica chiavi in mano: adeguamento impiantistico completo, realizzazione di controsoffitti curvi a secco, posa di pavimentazioni ad alto traffico e integrazione illuminotecnica.",
    deliverables: [
      "Consolidamento e adeguamento locale commerciale",
      "Opere a secco e travi curve scenografiche",
      "Posa pavimentazione in terrazzo veneziano",
      "Impianti speciali e illuminazione integrata",
    ],
    materials: ["Gyproc", "Mapei", "Kerakoll", "Fischer"],
    images: [
      "project-frosinone-1",
      "project-frosinone-2",
      "project-frosinone-3",
    ],
  },
  {
    id: 8,
    slug: "restyling-villa-itri",
    title: "Restyling Moderno Villa",
    city: "Itri",
    type: "Ristrutturazione Completa",
    categoryGroup: "Ristrutturazioni",
    scope: "General Contracting",
    summary:
      "Riqualificazione completa di villa unifamiliare con ampio patio esterno in gres effetto legno e isolamento termico continuo.",
    challenge:
      "Rinnovare integralmente l'estetica esterna e le prestazioni termiche di una villa indipendente datata, creando continuità tra interni e zona patio.",
    solution:
      "Rifacimento delle facciate con ciclo termoisolante, realizzazione di nuovo porticato attrezzato, posa di gres porcellanato effetto legno per esterni e nuovi serramenti ad alta efficienza.",
    deliverables: [
      "Restyling completo delle facciate",
      "Isolamento termico continuo dell'involucro",
      "Realizzazione porticato e patio esterno",
      "Posa pavimentazioni esterne in gres",
    ],
    materials: ["Fassa Bortolo", "Mapei", "Fischer"],
    images: ["project-itri-1", "project-itri-2"],
    featured: true,
    featuredImage: "/progetti/villa-itri-hd.jpg",
  },
  {
    id: 9,
    slug: "rifacimento-terrazzo-terracina",
    title: "Rifacimento Terrazzo Privato",
    city: "Terracina",
    citySlug: "terracina",
    type: "Ristrutturazione Esterna",
    categoryGroup: "Ristrutturazioni",
    scope: "Outdoor & Impermeabilizzazione",
    summary:
      "Ripristino completo della pavimentazione e del pacchetto impermeabilizzante per terrazzo esposto agli agenti atmosferici.",
    challenge:
      "Risolvere distacchi delle piastrelle e infiltrazioni verso i locali sottostanti dovuti a vecchi cicli impermeabili ormai fessurati.",
    solution:
      "Rimozione totale del vecchio pavimento, ripristino del massetto, applicazione di guaina elastica bicomponente con bandelle sui giunti e posa di nuova pavimentazione ingeliva.",
    deliverables: [
      "Demolizione pavimentazione e massetto ammalorato",
      "Nuovo massetto con pendenze calibrate",
      "Impermeabilizzazione elastica cementizia",
      "Posa nuova pavimentazione esterna e battiscopa",
    ],
    materials: ["Mapei", "Kerakoll"],
    images: [
      "terrazzo-terracina-1",
      "terrazzo-terracina-2",
      "terrazzo-terracina-3",
    ],
  },
  {
    id: 10,
    slug: "interior-design-penthouse-itri",
    title: "Ristrutturazione Completa Attico",
    city: "Itri",
    type: "Ristrutturazione Totale",
    categoryGroup: "Ristrutturazioni",
    scope: "Interior & Finiture di Pregio",
    summary:
      "Ristrutturazione completa d'interni con focus su zona living luminosa, bagno design con rivestimenti decorativi e finiture sartoriali.",
    challenge:
      "Riorganizzare gli spazi interni di un attico valorizzando luce naturale, funzionalità della zona giorno e caratterizzazione stilistica degli ambienti bagno.",
    solution:
      "Demolizioni e nuove tramezzature, impianti idro-termo-sanitari ed elettrici certificati, rasature lisce a regola d'arte e posa di grandi formati e rivestimenti di design.",
    deliverables: [
      "Ridisegno planimetrico degli spazi interni",
      "Impiantistica elettrica e idraulica completa",
      "Posa rivestimenti di design e grandi formati",
      "Finiture e tinteggiature d'interni",
    ],
    materials: ["Kerakoll", "Mapei", "Gyproc"],
    images: [
      "appartamento-itri-1",
      "appartamento-itri-2",
      "appartamento-itri-3",
    ],
  },
  {
    id: 11,
    slug: "restyling-totale-roma",
    title: "Restyling Totale & Impianti Speciali",
    city: "Roma",
    citySlug: "roma",
    type: "Opere Murarie & Impianti",
    categoryGroup: "Ristrutturazioni",
    scope: "Ristrutturazione Appartamenti",
    summary:
      "Opere murarie a secco con archi architettonici, impianti sottotraccia certificati e coibentazione elementi bagno da incasso.",
    challenge:
      "Eseguire una ristrutturazione integrale in contesto condominiale urbano a Roma, integrando dettagli architettonici curvi e nuova impiantistica ad alta precisione.",
    solution:
      "Realizzazione di archi e velette in cartongesso sagomato, tracciatura e posa completa di impianti elettrici/idraulici sottotraccia, installazione e isolamento acustico-termico della vasca da incasso.",
    deliverables: [
      "Opere murarie e cartongesso architettonico ad arco",
      "Impianti elettrici e idraulici sottotraccia",
      "Coibentazione e posa sanitari da incasso",
      "Gestione logistica in ambito urbano",
    ],
    materials: ["Gyproc", "Mapei", "Fischer"],
    images: ["cantiere-roma-1", "cantiere-roma-2", "cantiere-roma-3"],
  },
  {
    id: 12,
    slug: "restyling-viale-latina",
    title: "Restyling Viale d'Ingresso & Outdoor",
    city: "Latina",
    citySlug: "latina",
    type: "Ristrutturazione Esterna",
    categoryGroup: "Ristrutturazioni",
    scope: "Outdoor & Pavimentazioni",
    summary:
      "Trasformazione viale d'ingresso privato con sostituzione completa della pavimentazione esterna, cordoli e drenaggio.",
    challenge:
      "Sostituire una pavimentazione esterna usurata e soggetta a ristagni d'acqua, migliorando l'estetica dell'accesso principale e la resistenza ai carichi.",
    solution:
      "Scarifica e preparazione del sottofondo stabilizzato, posa di pavimentazione esterna carrabile ad alta resistenza con corretta gestione delle pendenze di scolo.",
    deliverables: [
      "Rimozione vecchia pavimentazione esterna",
      "Consolidamento sottofondo e quote di scolo",
      "Posa nuova pavimentazione outdoor",
      "Finitura bordi e raccordi d'ingresso",
    ],
    materials: ["Mapei", "Fassa Bortolo"],
    images: ["viale-latina-1", "viale-latina-2"],
  },
];

export function resolveProjectImages(project: ProjectItem): ImagePlaceholder[] {
  return project.images
    .map((id) => PlaceHolderImages.find((img) => img.id === id))
    .filter((img): img is ImagePlaceholder => Boolean(img));
}

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return projects.find((project) => project.slug === slug);
}

export function getProjectsByCitySlug(citySlug: string): ProjectItem[] {
  return projects.filter((project) => project.citySlug === citySlug);
}
