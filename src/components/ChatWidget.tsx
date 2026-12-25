"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { CHAT_ENDPOINT, OPEN_CHAT_EVENT } from "@/lib/chat-constants";

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

const DEFAULT_WELCOME =
  "¡Hola! Soy el asesor técnico de QueRuedasParaPatines.com. Dime qué modelo de patines tienes (Rollerblade, Powerslide, FR Skates, K2, Oxelo, Impala, Moxi...), tu peso y dónde patinas, y te indico el diámetro, dureza Shore A y rodamientos compatibles.";

const INITIAL_SUGGESTIONS = [
  "¿Qué ruedas 80 mm 85A recomiendas para asfalto urbano?",
  "¿Radar Energy 62 mm o Atom Pulse 65 mm para patines quad en calle?",
  "¿4×80 mm freeskate o triskate 3×110 mm para rutas largas?",
];

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: "assistant", content: DEFAULT_WELCOME },
  ]);
  const [suggestions, setSuggestions] = useState<string[]>(INITIAL_SUGGESTIONS);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [visitorId, setVisitorId] = useState<string>("qrpp-visitor");
  const bottomRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    try {
      let vid = localStorage.getItem("qrpp_visitor_id");
      if (!vid) {
        vid = `qrpp-${Math.random().toString(36).slice(2, 10)}`;
        localStorage.setItem("qrpp_visitor_id", vid);
      }
      setVisitorId(vid);
    } catch {
      // ignore storage errors
    }

    fetch(CHAT_ENDPOINT)
      .then((r) => r.json())
      .then((d) => {
        if (d?.ok && d?.config?.welcome_message) {
          setMessages([{ role: "assistant", content: d.config.welcome_message }]);
        }
      })
      .catch(() => {});

    const onOpenEvent = (ev: Event) => {
      const custom = ev as CustomEvent<{ prompt?: string }>;
      setOpen(true);
      if (custom?.detail?.prompt) setInput(custom.detail.prompt);
    };
    window.addEventListener(OPEN_CHAT_EVENT, onOpenEvent);
    return () => window.removeEventListener(OPEN_CHAT_EVENT, onOpenEvent);
  }, []);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, open]);

  async function sendMessage(text: string) {
    const clean = text.trim();
    if (!clean || loading) return;

    setMessages((prev) => [...prev, { role: "user", content: clean }]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch(CHAT_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "chat",
          visitor_id: visitorId,
          session_id: sessionId,
          page_url: window.location.href,
          message: clean,
        }),
      });
      const data = await res.json();
      if (data?.ok) {
        if (data.session_id) setSessionId(data.session_id);
        setMessages((prev) => [...prev, { role: "assistant", content: data.reply }]);
        if (Array.isArray(data.suggested_options) && data.suggested_options.length > 0) {
          setSuggestions(data.suggested_options);
        }
      } else {
        setMessages((prev) => [
          ...prev,
          {
            role: "assistant",
            content:
              "No pude responder en este instante. Prueba en unos segundos o usa nuestro Selector Interactivo de Ruedas arriba.",
          },
        ]);
      }
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            "Error temporal de conexión. Mientras tanto, consulta nuestro Selector Interactivo por modelo de patín, diámetro y dureza.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  return (
    <div className="fixed bottom-4 right-4 z-50">
      {open ? (
        <div className="flex h-[510px] w-[355px] max-w-[calc(100vw-2rem)] flex-col overflow-hidden rounded-3xl border border-[#221814]/15 bg-white shadow-2xl">
          <div className="flex items-center justify-between bg-[#221814] px-4 py-3 text-[#faf4ee]">
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#eeb892] font-mono text-xs font-black text-[#221814]">
                🛼
              </span>
              <div>
                <p className="font-display text-sm font-extrabold leading-tight">
                  Asesor QueRuedasParaPatines
                </p>
                <p className="font-mono text-[10px] text-[#eeb892]">
                  En línea · Ruedas, Durezas y Rodamientos
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Cerrar chat"
              className="rounded-lg px-2 py-1 text-xs text-[#eeb892] hover:bg-white/10 hover:text-white cursor-pointer"
            >
              ✕
            </button>
          </div>

          <div className="flex-1 space-y-3 overflow-y-auto bg-[#faf4ee] p-3.5 text-xs">
            {messages.map((m, idx) => (
              <div
                key={idx}
                className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 leading-relaxed whitespace-pre-wrap ${
                    m.role === "user"
                      ? "bg-[#221814] text-[#faf4ee]"
                      : "border border-[#e6d4c3] bg-white text-[#221814] shadow-xs"
                  }`}
                >
                  {m.content}
                </div>
              </div>
            ))}

            {loading && (
              <div className="flex justify-start">
                <div className="rounded-2xl border border-[#e6d4c3] bg-white px-3.5 py-2 text-[#785b4c]">
                  Calculando configuración ideal...
                </div>
              </div>
            )}

            {!loading && suggestions.length > 0 && messages.length <= 3 && (
              <div className="flex flex-wrap gap-1.5 pt-1">
                {suggestions.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => sendMessage(s)}
                    className="rounded-full border border-[#221814]/15 bg-white px-2.5 py-1.5 text-left text-[11px] font-semibold text-[#543d33] hover:border-[#c85a32] hover:text-[#221814] cursor-pointer"
                  >
                    {s}
                  </button>
                ))}
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          <form onSubmit={handleSubmit} className="flex items-center gap-2 border-t border-[#e6d4c3] bg-white p-2.5">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ej: qué ruedas pongo a mis FRX 80 o Impala..."
              className="flex-1 rounded-full border border-[#e6d4c3] bg-[#faf4ee] px-3.5 py-2 text-xs text-[#221814] placeholder:text-[#785b4c] focus:border-[#221814] focus:outline-none"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="rounded-full bg-[#221814] px-3.5 py-2 text-xs font-extrabold text-[#faf4ee] disabled:opacity-40 cursor-pointer"
            >
              Enviar
            </button>
          </form>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="flex items-center gap-2 rounded-full bg-[#221814] px-4 py-3 text-xs font-extrabold text-[#faf4ee] shadow-xl hover:bg-[#3d2922] transition-transform hover:-translate-y-0.5 cursor-pointer"
        >
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#eeb892] text-xs text-[#221814]">
            💬
          </span>
          <span>¿Qué rueda lleva tu patín?</span>
        </button>
      )}
    </div>
  );
}
