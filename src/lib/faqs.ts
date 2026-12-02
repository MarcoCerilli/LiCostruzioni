export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const serviceFaqs: FaqItem[] = [
  {
    id: "item-1",
    question: "Cos'è l'umidità di risalita?",
    answer:
      "È un fenomeno fisico (capillarità) in cui l'acqua del terreno risale attraverso i pori dei materiali da costruzione non isolati, trasportando sali che degradano intonaci e finiture.",
  },
  {
    id: "item-2",
    question: "Qual è la soluzione definitiva per l'umidità di risalita?",
    answer:
      "Interveniamo creando una barriera chimica idrofobizzante alla base del muro e applicando intonaci deumidificanti macroporosi che permettono alla parete di respirare ed espellere l'umidità accumulata.",
  },
  {
    id: "item-3",
    question: "Come funzionano tempi, preventivi e pratiche edilizie (CILA/SCIA)?",
    answer:
      "Dopo il sopralluogo tecnico gratuito forniamo un computo metrico estimativo analitico con costi e cronoprogramma definiti a contratto, gestendo internamente direzione lavori e pratiche autorizzative.",
  },
  {
    id: "item-4",
    question: "Lavorate con personale diretto e certificazione SOA?",
    answer:
      "Sì. L.I-Costruzioni SRL opera con maestranze interne, attrezzature di proprietà e Attestazione SOA N. 8148/69/07 del 20/07/2026 per commesse residenziali, commerciali e appalti pubblici.",
  },
];
