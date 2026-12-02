"use client";

import { useState, useRef, useEffect, ReactNode } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { X, Send, HardHat, MessageCircle } from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";
import { chatWithDigitalGeometer } from "@/ai/flows/chat-with-digital-geometer";
import { cn } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";
import { trackEvent } from "@/lib/analytics";

type Message = {
  role: "user" | "model";
  content: string;
};

function renderInlineBold(text: string): ReactNode[] {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, idx) => {
    if (part.startsWith("**") && part.endsWith("**") && part.length > 4) {
      return (
        <strong key={idx} className="font-bold text-slate-950">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return <span key={idx}>{part}</span>;
  });
}

function FormattedChatMessage({ content }: { content: string }) {
  const lines = content.split("\n");
  const blocks: ReactNode[] = [];
  let listItems: string[] = [];

  const flushList = (keyPrefix: string) => {
    if (listItems.length === 0) return;
    blocks.push(
      <ul key={keyPrefix} className="list-disc pl-4 space-y-1 my-1.5">
        {listItems.map((item, idx) => (
          <li key={idx}>{renderInlineBold(item)}</li>
        ))}
      </ul>,
    );
    listItems = [];
  };

  lines.forEach((rawLine, idx) => {
    const line = rawLine.trim();
    const bulletMatch = line.match(/^[-*•]\s+(.*)$/);
    if (bulletMatch) {
      listItems.push(bulletMatch[1]);
      return;
    }

    flushList(`ul-${idx}`);

    if (!line) return;
    blocks.push(
      <p key={`p-${idx}`} className={blocks.length > 0 ? "mt-1.5" : undefined}>
        {renderInlineBold(line)}
      </p>,
    );
  });

  flushList("ul-end");

  return <>{blocks.length > 0 ? blocks : content}</>;
}

export function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "model",
      content:
        "Buongiorno! Sono il Consulente Tecnico di L.I-Costruzioni SRL. Come posso aiutarti oggi per il tuo progetto?",
    },
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    if (!isOpen) return;
    scrollToBottom();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [messages, isOpen]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;
    const userMessage = input.trim();
    setInput("");
    setMessages((prev) => [...prev, { role: "user", content: userMessage }]);
    setIsLoading(true);

    try {
      const result = await chatWithDigitalGeometer({
        message: userMessage,
        chatHistory: messages,
      });

      setMessages((prev) => [
        ...prev,
        { role: "model", content: result.response },
      ]);

      if (result.leadCollected) {
        trackEvent("chatbot_lead_collected");
        toast({
          title: "Richiesta Ricevuta",
          description: "Ti contatteremo presto per il sopralluogo tecnico.",
        });
      }
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "model",
          content: "Si è verificato un errore tecnico. Riprova tra poco.",
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed bottom-20 md:bottom-6 right-4 sm:right-6 z-[70] flex flex-col items-end gap-2.5 font-sans pointer-events-none">
      {/* FINESTRA DIALOGO CHAT */}
      {isOpen && (
        <Card
          role="dialog"
          aria-label="Consulenza Tecnica L.I-Costruzioni"
          className="pointer-events-auto w-[310px] sm:w-[360px] h-[460px] flex flex-col shadow-2xl border border-amber-200/80 animate-in fade-in zoom-in-95 slide-in-from-bottom-4 duration-300 overflow-hidden rounded-2xl bg-white mb-1"
        >
          {/* Header Chat */}
          <div className="bg-slate-950 p-3.5 flex justify-between items-center shrink-0 border-b border-amber-500/20 text-white">
            <div className="flex items-center gap-2.5">
              <div
                className="bg-amber-500 p-1.5 rounded-lg text-slate-950"
                aria-hidden="true"
              >
                <HardHat className="h-4 w-4" />
              </div>
              <div className="leading-tight">
                <p className="font-bold text-xs tracking-tight uppercase text-white flex items-center gap-1.5">
                  Consulenza Tecnica
                </p>
                <p className="text-[8px] text-amber-400 font-bold tracking-[0.2em] uppercase">
                  L.I-Costruzioni SRL
                </p>
              </div>
            </div>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsOpen(false)}
              className="h-7 w-7 hover:bg-white/10 text-slate-300 hover:text-white rounded-lg"
              aria-label="Chiudi chat assistenza tecnica"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>

          {/* Area Messaggi */}
          <div
            aria-live="polite"
            aria-relevant="additions"
            className="flex-grow overflow-y-auto p-4 space-y-3 bg-slate-50/70"
          >
            {messages.map((msg, i) => (
              <div
                key={i}
                className={cn(
                  "flex items-start gap-2 animate-in fade-in duration-300",
                  msg.role === "user" ? "flex-row-reverse" : "flex-row",
                )}
              >
                <div
                  className={cn(
                    "p-3 text-[11px] leading-relaxed shadow-sm max-w-[85%] font-medium",
                    msg.role === "user"
                      ? "bg-amber-500 text-slate-950 font-semibold rounded-2xl rounded-tr-none"
                      : "bg-white border border-slate-200 text-slate-800 rounded-2xl rounded-tl-none",
                  )}
                >
                  {msg.role === "model" ? (
                    <FormattedChatMessage content={msg.content} />
                  ) : (
                    msg.content
                  )}
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex gap-2">
                <div className="bg-amber-500/10 border border-amber-500/20 px-3 py-2 rounded-xl text-[10px] text-amber-700 font-bold uppercase tracking-wider animate-pulse">
                  Sto preparando la risposta...
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Area Input */}
          <div className="p-3 bg-white border-t border-slate-100 shrink-0 space-y-1.5">
            <div className="flex items-center gap-2 bg-slate-100 rounded-xl px-3 py-1.5 border border-slate-200/80 focus-within:border-amber-500 focus-within:ring-2 focus-within:ring-amber-500/20 focus-within:bg-white transition-all">
              <input
                type="text"
                placeholder="Scrivi una domanda o richiedi info..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.nativeEvent.isComposing) {
                    e.preventDefault();
                    handleSend();
                  }
                }}
                maxLength={1000}
                aria-label="Messaggio per il consulente tecnico"
                className="flex-1 min-w-0 bg-transparent border-0 rounded-none shadow-none outline-none focus:outline-none focus-visible:outline-none focus-visible:ring-0 focus-visible:ring-offset-0 h-8 px-1 text-xs text-slate-800 placeholder:text-slate-400 placeholder:text-xs"
              />
              <Button
                size="icon"
                onClick={handleSend}
                disabled={isLoading || !input.trim()}
                aria-label="Invia messaggio"
                className="h-7 w-7 bg-amber-500 hover:bg-amber-400 text-slate-950 rounded-lg transition-colors shrink-0"
              >
                <Send className="h-3 w-3" aria-hidden="true" />
              </Button>
            </div>
            <p className="text-[9px] text-slate-500 text-center">
              Dati usati solo per ricontattarti •{" "}
              <Link href="/privacy" className="underline hover:text-amber-600">
                Privacy
              </Link>
            </p>
          </div>
        </Card>
      )}

      {/* PULSANTI FLOTTANTI DI AZIONE */}
      <div className="flex flex-col items-end gap-3 pointer-events-auto">
        {!isOpen && (
          <button
            type="button"
            onClick={() => setIsOpen(true)}
            aria-label="Apri la chat per chiedere informazioni"
            className="bg-white/95 backdrop-blur-md text-slate-800 border border-slate-200/90 shadow-lg hover:shadow-xl hover:border-slate-300 hover:-translate-y-0.5 transition-all duration-200 rounded-full h-11 sm:pl-2 sm:pr-4 px-0 w-11 sm:w-auto flex items-center justify-center gap-2.5 group"
          >
            <span className="h-7 w-7 rounded-full bg-slate-900 text-amber-400 flex items-center justify-center shrink-0">
              <MessageCircle className="h-3.5 w-3.5" />
            </span>
            <span className="text-xs font-semibold text-slate-800 hidden sm:inline">
              Chiedi informazioni
            </span>
          </button>
        )}

        {/* BOTTONE WHATSAPP DESKTOP (Su mobile è già nella MobileStickyBar) */}
        <a
          href="https://wa.me/393248643886"
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackEvent("floating_whatsapp_click")}
          aria-label="Contattaci su WhatsApp"
          className="hidden md:flex items-center justify-center rounded-full h-12 w-12 bg-[#25D366] text-white shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all duration-200"
        >
          <WhatsAppIcon className="h-7 w-7 fill-current" />
        </a>
      </div>
    </div>
  );
}
