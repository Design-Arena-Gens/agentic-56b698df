"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLeadConfig } from "@/context/LeadConfigContext";

export type AgentMessage = {
  id: string;
  role: "assistant" | "user" | "system";
  content: string;
  createdAt: number;
};

const agentIntro = `I am your embedded revenue teammate. I'll learn your offer, profile prospects, and craft tailored outreach. Ready when you are.`;

function createId() {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }
  return Math.random().toString(36).slice(2);
}

export function LeadAgent() {
  const { config } = useLeadConfig();
  const [messages, setMessages] = useState<AgentMessage[]>([
    {
      id: createId(),
      role: "assistant",
      content: agentIntro,
      createdAt: Date.now()
    }
  ]);
  const [input, setInput] = useState("");
  const [isThinking, setIsThinking] = useState(false);
  const scrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const node = scrollRef.current;
    if (!node) return;
    node.scrollTo({ top: node.scrollHeight, behavior: "smooth" });
  }, [messages, isThinking]);

  const businessSummary = useMemo(
    () =>
      `${config.businessName} | ${config.industry}\nIdeal customer: ${config.idealCustomer}\nValue prop: ${config.valueProposition}\nDifferentiators: ${config.differentiators}\nTone: ${config.tone}\nCTA: ${config.callToAction}`,
    [config]
  );

  async function handleSend(e?: React.FormEvent, override?: string) {
    e?.preventDefault();
    const payload = (override ?? input).trim();
    if (!payload) return;

    const userMessage: AgentMessage = {
      id: createId(),
      role: "user",
      content: payload,
      createdAt: Date.now()
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsThinking(true);

    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          messages: [...messages, userMessage].map(({ role, content }) => ({ role, content })),
          config: businessSummary
        })
      });

      if (!response.ok) {
        throw new Error(await response.text());
      }

      const { reply } = (await response.json()) as { reply: string };

      const assistantMessage: AgentMessage = {
        id: createId(),
        role: "assistant",
        content: reply,
        createdAt: Date.now()
      };

      setMessages((prev) => [...prev, assistantMessage]);
    } catch (error) {
      const assistantMessage: AgentMessage = {
        id: createId(),
        role: "assistant",
        content:
          error instanceof Error
            ? `I hit a snag: ${error.message}. Try again in a moment or confirm your API key configuration.`
            : "I hit an unexpected issue. Please try again.",
        createdAt: Date.now()
      };
      setMessages((prev) => [...prev, assistantMessage]);
    } finally {
      setIsThinking(false);
    }
  }

  const presetQuestions = [
    "Draft an outreach email for a mid-market prospect",
    "What questions should I ask to qualify a new lead?",
    "Summarize our offer for an enterprise buyer",
    "Generate a LinkedIn DM with a hook and CTA"
  ];

  return (
    <div className="flex h-full min-h-[720px] flex-col overflow-hidden rounded-3xl border border-slate-800/70 bg-slate-900/70 backdrop-blur">
      <header className="border-b border-slate-800/70 px-6 py-5">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-semibold text-primary-300">LeadGen Copilot</p>
            <p className="text-xs text-slate-400">Briefs, outreach, and qualification workflows tailored automatically.</p>
          </div>
          <div className="flex items-center gap-2 text-xs text-slate-400">
            <span className="inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400/90" />
            Live
          </div>
        </div>
      </header>
      <div ref={scrollRef} className="scrollbar-thin flex-1 space-y-4 overflow-y-auto px-6 py-6">
        <AnimatePresence initial={false}>
          {messages.map((message) => (
            <motion.div
              key={message.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -5 }}
              transition={{ duration: 0.15 }}
              className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed shadow-lg shadow-black/10 ${
                message.role === "assistant"
                  ? "bg-slate-800/70 text-slate-100"
                  : "ml-auto bg-primary-500/90 text-white"
              }`}
            >
              {message.content}
            </motion.div>
          ))}
        </AnimatePresence>
        {isThinking && (
          <div className="flex items-center gap-2 text-xs text-slate-400">
            <span className="inline-flex h-2 w-2 animate-ping rounded-full bg-primary-400" />
            Agent drafting response...
          </div>
        )}
      </div>
      <div className="border-t border-slate-800/70 px-6 py-4">
        <div className="mb-3 flex flex-wrap gap-2">
          {presetQuestions.map((q) => (
            <button
              key={q}
              type="button"
              onClick={() => {
                setInput("");
                void handleSend(undefined, q);
              }}
              className="rounded-full border border-slate-700/70 px-3 py-1 text-xs text-slate-300 transition hover:border-primary-500/60 hover:text-primary-100"
            >
              {q}
            </button>
          ))}
        </div>
        <form onSubmit={handleSend} className="flex items-center gap-3">
          <input
            value={input}
            onChange={(event) => setInput(event.target.value)}
            placeholder="Ask the agent to craft copy, qualify leads, or build follow-ups..."
            className="flex-1 rounded-2xl border border-slate-700/70 bg-slate-950/60 px-4 py-3 text-sm text-slate-100 placeholder:text-slate-500 focus:border-primary-400 focus:outline-none focus:ring-2 focus:ring-primary-500/30"
          />
          <button
            type="submit"
            disabled={isThinking}
            className="rounded-2xl bg-primary-500 px-4 py-3 text-sm font-semibold text-white transition hover:bg-primary-400 disabled:cursor-not-allowed disabled:bg-primary-500/50"
          >
            {isThinking ? "Thinking" : "Send"}
          </button>
        </form>
      </div>
    </div>
  );
}
