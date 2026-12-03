"use server";

import { genkit, z } from "genkit";
import * as admin from "firebase-admin";
import { headers } from "next/headers";
import { Resend } from "resend";

// Inizializzazione lazy: evita crash all'import se le credenziali non sono disponibili
function getDb() {
  if (!admin.apps.length) {
    admin.initializeApp();
  }
  return admin.firestore();
}

const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX_REQUESTS = 15;
const ipRequests = new Map<string, { count: number; resetAt: number }>();

function checkRateLimit(ip: string): boolean {
  const now = Date.now();

  if (ipRequests.size > 500) {
    for (const [key, entry] of ipRequests.entries()) {
      if (entry.resetAt <= now) ipRequests.delete(key);
    }
  }

  const existing = ipRequests.get(ip);
  if (!existing || existing.resetAt <= now) {
    ipRequests.set(ip, { count: 1, resetAt: now + RATE_WINDOW_MS });
    return true;
  }

  if (existing.count >= RATE_MAX_REQUESTS) {
    return false;
  }

  existing.count += 1;
  return true;
}

const escapeHtml = (v: string) =>
  v
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

const ai = genkit({});

export const chatWithDigitalGeometer = ai.defineFlow(
  {
    name: "chatWithDigitalGeometer",
    inputSchema: z.object({
      message: z.string().min(1).max(1000),
      chatHistory: z
        .array(
          z.object({
            role: z.enum(["user", "model"]),
            content: z.string().max(4000),
          }),
        )
        .max(30)
        .optional(),
    }),
    outputSchema: z.object({
      response: z.string(),
      leadCollected: z.boolean(),
    }),
  },
  async (input) => {
    try {
      const hdrs = await headers();
      const forwarded = hdrs.get("x-forwarded-for");
      const ip =
        forwarded?.split(",")[0]?.trim() ||
        hdrs.get("x-real-ip") ||
        "unknown";
      if (!checkRateLimit(ip)) {
        return {
          response:
            "Hai inviato diversi messaggi in pochi minuti. Per assistenza immediata chiamaci o scrivici su WhatsApp al **+39 324 864 3886**.",
          leadCollected: false,
        };
      }
    } catch {
      // Se headers() non è disponibile in contesti non-request, continua senza bloccare
    }

    const API_KEY = process.env.GOOGLE_GENAI_API_KEY;
    if (!API_KEY) {
      console.error("GOOGLE_GENAI_API_KEY non configurata");
      return {
        response:
          "Il consulente non è al momento disponibile. Ci contatti al +39 324 864 3886 o su WhatsApp.",
        leadCollected: false,
      };
    }

    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${API_KEY}`;

    const systemInstruction = `Sei il Consulente Tecnico di L.I-Costruzioni SRL.
Impresa edile e General Contractor operativa su tutto il territorio del Lazio per costruzioni civili, ristrutturazioni e risanamento.

COMPETENZE CORE:
1. Ristrutturazioni e Nuove Costruzioni SOA: Gestione integrale del cantiere con maestranze dirette, mezzi di proprietà e Attestazione SOA N. 8148/69/07.
2. Protocollo Umidità: Analisi igrometrica preliminare, barriere chimiche idrofobizzanti e intonaci deumidificanti macroporosi per agire sulla causa (risalita capillare), evitando interventi puramente estetici.
3. Consolidamento e Finiture: Interventi strutturali, efficienza energetica e posa di materiali certificati (Mapei, Kerakoll, Fassa Bortolo, Gyproc).

REGOLE DI RISPOSTA E VINCOLI:
- Territorio: Parla di operatività su tutto il territorio del Lazio. NON elencare mai liste di singoli comuni nelle risposte; se l'utente indica una località del Lazio, conferma semplicemente la copertura nella zona.
- Niente promesse assolute: NON promettere "garanzie di risultato" generiche prima di aver visto l'immobile. Sottolinea invece la serietà dell'approccio tecnico: sopralluogo gratuito, diagnosi/analisi igrometrica in sito, computo dettagliato e impiego di cicli e materiali certificati.
- Umidità: Se l'utente segnala muffa o risalita, spiega che occorre intervenire sulla causa alla base della muratura dopo un rilievo igrometrico in cantiere, proponendo il sopralluogo tecnico.
- Stile: Chiaro, professionale, concreto e leggibile (usa **grassetti** e punti elenco con -).
- Gestione Contatti: Quando chiedi Nome e Telefono, specifica che i dati serviranno esclusivamente a Jessica o Luca per fissare il sopralluogo tecnico.

REGOLA D'ORO PER I DATI:
Se l'utente fornisce i dati, conferma di averli ricevuti e comunica che la segreteria tecnica lo contatterà entro 24h via telefono o WhatsApp. Non simulare l'avvio di chiamate telefoniche.

LIMITE: Max 150 parole.`;

    const contents = [
      ...(input.chatHistory || []).slice(-20).map((h) => ({
        role: h.role === "model" ? "model" : "user",
        parts: [{ text: h.content }],
      })),
      { role: "user", parts: [{ text: input.message }] },
    ];

    try {
      const response = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          systemInstruction: {
            parts: [{ text: systemInstruction }],
          },
          contents,
          generationConfig: {
            temperature: 0.7,
            maxOutputTokens: 1200,
            topP: 0.95,
          },
        }),
      });

      const data = await response.json().catch(() => null);

      if (!response.ok) {
        throw new Error(
          `Errore API Google: ${response.status} ${JSON.stringify(data?.error ?? "")}`,
        );
      }

      const responseText: string | undefined = data?.candidates?.[0]?.content
        ?.parts
        ?.map((p: { text?: string }) => p.text ?? "")
        .join("")
        .trim();
      if (!responseText) throw new Error("Risposta vuota dal modello");

      // Logica Lead Avanzata: Cattura Telefono / Email
      const phoneMatch = input.message
        .replace(/[\s.-]/g, "")
        .match(/\+?\d{7,}/);
      const emailMatch = input.message.match(
        /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/,
      );
      let leadCollected = false;

      if (phoneMatch || emailMatch) {
        const detectedPhone = phoneMatch ? phoneMatch[0] : "Non fornito";
        const detectedEmail = emailMatch ? emailMatch[0] : "Non fornita";
        const isUmidita = input.message.toLowerCase().includes("umidit");

        // 1. Salvataggio Firestore (isolato)
        try {
          await getDb()
            .collection("leads")
            .add({
              fullMessage: input.message,
              detectedPhone,
              detectedEmail,
              timestamp: admin.firestore.FieldValue.serverTimestamp(),
              source: "geometra_digitale_v2",
              tags: isUmidita ? ["umidità"] : ["generale"],
            });
          leadCollected = true;
        } catch (dbError) {
          console.error("ERRORE salvataggio lead:", dbError);
        }

        // 2. Notifica immediata via email tramite Resend (isolata e non bloccante)
        if (process.env.RESEND_API_KEY) {
          try {
            const resend = new Resend(process.env.RESEND_API_KEY);
            const safeMsg = escapeHtml(input.message).replace(/\n/g, "<br>");
            const safePhone = escapeHtml(detectedPhone);
            const safeEmail = escapeHtml(detectedEmail);
            const telHref = detectedPhone.replace(/[^\d+]/g, "");

            const emailRes = await resend.emails.send({
              from: "Consulenza Tecnica L.I-Costruzioni <luca@li-costruzionisrl.it>",
              to: ["licostruzioni.luca@gmail.com"],
              subject: `Nuovo Lead dalla Chat del Sito (${isUmidita ? "Umidità" : "Richiesta Tecnica"})`,
              html: `
                <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #e2e8f0; border-radius: 12px; overflow: hidden;">
                  <div style="background-color: #0f172a; padding: 20px; text-align: center;">
                    <h1 style="color: #c29243; margin: 0; font-size: 18px; text-transform: uppercase;">Nuovo Contatto dalla Chat del Sito</h1>
                  </div>
                  <div style="padding: 24px; background-color: #ffffff;">
                    <p style="margin: 0 0 12px 0; color: #334155;"><strong>Telefono rilevato:</strong> ${
                      telHref
                        ? `<a href="tel:${telHref}" style="color: #d97706;">${safePhone}</a>`
                        : safePhone
                    }</p>
                    <p style="margin: 0 0 16px 0; color: #334155;"><strong>Email rilevata:</strong> ${safeEmail}</p>
                    <div style="padding: 16px; background-color: #f8fafc; border-radius: 8px; border: 1px solid #e2e8f0;">
                      <strong style="display: block; margin-bottom: 6px; font-size: 12px; color: #64748b; text-transform: uppercase;">Messaggio cliente:</strong>
                      <p style="margin: 0; color: #0f172a; line-height: 1.5;">${safeMsg}</p>
                    </div>
                  </div>
                </div>
              `,
            });

            if (!emailRes.error) {
              leadCollected = true;
            } else {
              console.error("Errore invio email lead chatbot:", emailRes.error);
            }
          } catch (mailError) {
            console.error("ERRORE invio email lead chatbot:", mailError);
          }
        }
      }

      return { response: responseText, leadCollected };
    } catch (error) {
      console.error("ERRORE:", error);
      return {
        response:
          "C'è stato un piccolo intoppo tecnico. Mi lasci il suo numero così la richiamo?",
        leadCollected: false,
      };
    }
  },
);
