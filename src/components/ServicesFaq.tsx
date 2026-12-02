"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { FaqItem } from "@/lib/faqs";

export function ServicesFaq({ items }: { items: FaqItem[] }) {
  return (
    <Accordion type="single" collapsible className="w-full">
      {items.map((faq) => (
        <AccordionItem key={faq.id} value={faq.id} className="border-slate-100">
          <AccordionTrigger className="font-bold uppercase text-xs tracking-widest text-slate-700 hover:text-amber-500 transition-colors py-4 text-left">
            {faq.question}
          </AccordionTrigger>
          <AccordionContent className="text-slate-500 leading-relaxed pb-4">
            {faq.answer}
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
