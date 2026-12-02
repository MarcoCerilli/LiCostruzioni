"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Send, Loader2 } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { trackEvent } from "@/lib/analytics";

export function ContactForm() {
  const router = useRouter();
  const { toast } = useToast();
  const [isPending, setIsPending] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);

    // 1. Controllo Honeypot (Antispam silenzioso)
    if (formData.get("_honey")) {
      return;
    }

    setIsPending(true);

    const intervento = (formData.get("intervento") as string) || "altro";

    const data = {
      nome: formData.get("nome") as string,
      telefono: formData.get("telefono") as string,
      email: formData.get("email") as string,
      intervento,
      messaggio: formData.get("messaggio") as string,
    };

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        const errPayload = await response.json().catch(() => null);
        throw new Error(errPayload?.error || "Errore durante l'invio");
      }

      trackEvent("lead_form_submit", { intervento });
      router.push("/contatti/grazie");
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Invio non riuscito",
        description:
          error instanceof Error
            ? `${error.message}. Per favore riprova o chiamaci al +39 324 864 3886.`
            : "Si è verificato un errore. Riprova o chiamaci al +39 324 864 3886.",
      });
    } finally {
      setIsPending(false);
    }
  }

  return (
    <Card className="bg-white p-6 md:p-8 border-slate-100 shadow-xl rounded-3xl">
      <div className="mb-6">
        <h2 id="form-title" className="text-2xl font-black text-slate-900 mb-1.5">
          Invia la tua Richiesta
        </h2>
        <p className="text-sm text-slate-500">
          Ti risponderemo entro 24 ore lavorative.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Honeypot per prevenire spam */}
        <input
          type="text"
          name="_honey"
          className="hidden"
          tabIndex={-1}
          aria-hidden="true"
          autoComplete="off"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="space-y-2">
            <label
              htmlFor="nome"
              className="text-[10px] font-black uppercase tracking-widest text-slate-600 ml-1"
            >
              Nome Completo
            </label>
            <Input
              id="nome"
              name="nome"
              placeholder="Mario Rossi"
              autoComplete="name"
              required
              className="h-12 rounded-xl bg-slate-50 border-slate-200 focus:ring-amber-500 transition-all"
            />
          </div>
          <div className="space-y-2">
            <label
              htmlFor="telefono"
              className="text-[10px] font-black uppercase tracking-widest text-slate-600 ml-1"
            >
              Telefono
            </label>
            <Input
              id="telefono"
              name="telefono"
              type="tel"
              placeholder="+39 3XX XXX XXXX"
              autoComplete="tel"
              required
              className="h-12 rounded-xl bg-slate-50 border-slate-200 focus:ring-amber-500 transition-all"
            />
          </div>
        </div>

        <div className="space-y-2">
          <label
            htmlFor="email"
            className="text-[10px] font-black uppercase tracking-widest text-slate-600 ml-1"
          >
            Email
          </label>
          <Input
            id="email"
            name="email"
            type="email"
            placeholder="mario.rossi@esempio.it"
            autoComplete="email"
            required
            className="h-12 rounded-xl bg-slate-50 border-slate-200 focus:ring-amber-500 transition-all"
          />
        </div>

        <div className="space-y-2">
          <label
            htmlFor="intervento"
            className="text-[10px] font-black uppercase tracking-widest text-slate-600 ml-1"
          >
            Tipo di Intervento
          </label>
          <select
            id="intervento"
            name="intervento"
            required
            className="flex h-12 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500 transition-all text-slate-900"
          >
            <option value="">Seleziona un&apos;opzione...</option>
            <option value="ristrutturazione-totale">
              Ristrutturazione Totale
            </option>
            <option value="nuova-costruzione">Nuova Costruzione</option>
            <option value="rifacimento-bagno-cucina">
              Rifacimento Bagno/Cucina
            </option>
            <option value="manutenzione-esterni">
              Manutenzione Esterni / Facciate
            </option>
            <option value="altro">Altro</option>
          </select>
        </div>

        <div className="space-y-2">
          <label
            htmlFor="messaggio"
            className="text-[10px] font-black uppercase tracking-widest text-slate-600 ml-1"
          >
            Messaggio
          </label>
          <Textarea
            id="messaggio"
            name="messaggio"
            placeholder="Parlaci del tuo progetto..."
            required
            className="rounded-xl bg-slate-50 border-slate-200 focus:ring-amber-500 min-h-[120px] transition-all"
          />
        </div>

        <div className="flex items-start gap-3 pt-1">
          <input
            id="privacy-consent"
            name="privacyConsent"
            type="checkbox"
            required
            className="mt-1 h-4 w-4 rounded border-slate-300 text-amber-500 focus:ring-amber-500 accent-amber-500"
          />
          <label
            htmlFor="privacy-consent"
            className="text-xs text-slate-500 leading-relaxed"
          >
            Dichiaro di aver letto l&apos;
            <Link
              href="/privacy"
              className="text-amber-700 font-semibold hover:underline"
            >
              Informativa sulla Privacy
            </Link>{" "}
            e autorizzo L.I-Costruzioni SRL al trattamento dei dati per gestire la
            mia richiesta di sopralluogo o preventivo.
          </label>
        </div>

        <div className="pt-2">
          <Button
            type="submit"
            disabled={isPending}
            className="w-full sm:w-auto sm:min-w-[230px] h-12 px-7 rounded-xl bg-slate-900 text-white hover:bg-amber-500 hover:text-slate-950 font-bold text-xs uppercase tracking-widest shadow-md transition-all group"
          >
            {isPending ? (
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            ) : (
              <>
                Richiedi Preventivo
                <Send className="ml-2 h-4 w-4 group-hover:translate-x-1 group-hover:-translate-y-0.5 transition-transform" />
              </>
            )}
          </Button>
        </div>
      </form>
    </Card>
  );
}
