"use client";

import { useState, useRef, useEffect } from "react";
import { Sparkles, X, Send } from "lucide-react";

type Message = {
  role: "user" | "model";
  text: string;
};

export default function CuratorAgent() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "model",
      text: "Welcome to vob. I am your Art Curator & Studio Advisor. Are you looking to acquire Painting, Calligraphy, or Ornamentation, or preparing a piece for the market?",
    },
  ]);

  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({
      top: scrollRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [messages, isOpen]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || loading) return;

    const userMessage: Message = { role: "user", text: input.trim() };
    const updatedMessages = [...messages, userMessage];

    setMessages(updatedMessages);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/curator", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: updatedMessages }),
      });

      const data = await res.json();
      if (data.reply) {
        setMessages((prev) => [...prev, { role: "model", text: data.reply }]);
      } else {
        setMessages((prev) => [
          ...prev,
          { role: "model", text: "Apologies—I encountered a brief interruption. Please try again." },
        ]);
      }
    } catch {
      setMessages((prev) => [
        ...prev,
        { role: "model", text: "Connection error. Please check your network and try again." },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <button
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Open AI Curator"
        className="fixed bottom-6 right-6 z-50 flex items-center gap-2.5 rounded-full border border-amber-500/30 bg-neutral-950/90 px-5 py-3.5 text-sm font-medium tracking-wide text-amber-100 shadow-2xl backdrop-blur-md transition hover:border-amber-400 hover:bg-neutral-900"
      >
        <Sparkles className="h-4 w-4 text-amber-400" />
        <span>{isOpen ? "Close Advisor" : "vob. Curator"}</span>
      </button>

      {isOpen && (
        <div className="fixed bottom-22 right-6 z-50 flex h-[500px] w-[360px] sm:w-[400px] flex-col overflow-hidden rounded-2xl border border-amber-500/20 bg-[#090807]/95 text-amber-50 shadow-2xl backdrop-blur-xl">
          <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
            <div className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-amber-400" />
              <div>
                <h3 className="text-sm font-semibold tracking-wider uppercase text-amber-100">
                  vob. Art Concierge
                </h3>
                <p className="text-[11px] text-neutral-400">
                  Painting • Calligraphy • Ornamentation
                </p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="rounded-lg p-1 text-neutral-400 transition hover:bg-white/5 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div
            ref={scrollRef}
            className="flex-1 space-y-4 overflow-y-auto p-4 text-sm leading-relaxed"
          >
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`flex ${
                  msg.role === "user" ? "justify-end" : "justify-start"
                }`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-4 py-2.5 whitespace-pre-wrap ${
                    msg.role === "user"
                      ? "bg-amber-500/20 border border-amber-500/30 text-amber-50"
                      : "bg-neutral-900/90 border border-white/10 text-neutral-200"
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}
            {loading && (
              <div className="flex justify-start">
                <div className="rounded-2xl border border-white/10 bg-neutral-900/90 px-4 py-2.5 text-xs text-amber-300/80 animate-pulse">
                  Curating response...
                </div>
              </div>
            )}
          </div>

          <form
            onSubmit={handleSend}
            className="flex items-center gap-2 border-t border-white/10 bg-neutral-950 p-3"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about artworks, pricing, or commissions..."
              className="flex-1 bg-transparent px-2 py-1.5 text-sm text-white placeholder-neutral-500 focus:outline-none"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="rounded-xl bg-amber-500 p-2 text-neutral-950 transition hover:bg-amber-400 disabled:opacity-40"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>
        </div>
      )}
    </>
  );
}