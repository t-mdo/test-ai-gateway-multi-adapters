"use client";

import { useChat } from "@ai-sdk/react";
import { DefaultChatTransport } from "ai";
import { useEffect, useRef, useState } from "react";

const adapters = [
  { id: "openai", label: "OpenAI", api: "/api/chat-openai", color: "#19c37d" },
  { id: "anthropic", label: "Anthropic", api: "/api/chat-anthropic", color: "#d97706" },
  { id: "google", label: "Google", api: "/api/chat-google", color: "#4285f4" },
  { id: "mistral", label: "Mistral", api: "/api/chat-mistral", color: "#f97316" },
];

function ChatPanel({ adapter }: { adapter: (typeof adapters)[number] }) {
  const [transport] = useState(
    () => new DefaultChatTransport({ api: adapter.api })
  );
  const { messages, sendMessage, status } = useChat({ transport });
  const [input, setInput] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo(0, scrollRef.current.scrollHeight);
  }, [messages]);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!input.trim()) return;
    sendMessage({ text: input });
    setInput("");
  }

  return (
    <div className="flex h-full flex-col border border-white/10 rounded-lg overflow-hidden">
      <div
        className="px-3 py-2 text-sm font-semibold"
        style={{ backgroundColor: adapter.color }}
      >
        {adapter.label}
      </div>
      <div ref={scrollRef} className="flex-1 overflow-y-auto bg-[#343541]">
        {messages.length === 0 && (
          <div className="flex h-full items-center justify-center">
            <span className="text-white/30 text-sm">{adapter.label}</span>
          </div>
        )}
        {messages.map((m) => (
          <div
            key={m.id}
            className={m.role === "assistant" ? "bg-[#444654]" : ""}
          >
            <div className="flex gap-3 px-3 py-3 text-sm">
              <div
                className="flex h-6 w-6 shrink-0 items-center justify-center rounded-sm text-xs font-bold"
                style={{ backgroundColor: adapter.color }}
              >
                {m.role === "assistant" ? "AI" : "U"}
              </div>
              <div className="min-w-0 whitespace-pre-wrap leading-6">
                {m.parts.map((part, i) =>
                  part.type === "text" ? <span key={i}>{part.text}</span> : null
                )}
              </div>
            </div>
          </div>
        ))}
        {status === "submitted" && (
          <div className="bg-[#444654]">
            <div className="flex gap-3 px-3 py-3">
              <div
                className="flex h-6 w-6 shrink-0 items-center justify-center rounded-sm text-xs font-bold"
                style={{ backgroundColor: adapter.color }}
              >
                AI
              </div>
              <div className="h-4 w-4 animate-pulse rounded-full bg-white/20" />
            </div>
          </div>
        )}
      </div>
      <div className="border-t border-white/10 bg-[#343541] p-2">
        <form onSubmit={submit} className="flex items-end gap-2">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                submit(e);
              }
            }}
            placeholder="Send a message..."
            rows={1}
            className="flex-1 resize-none rounded-md border border-white/20 bg-[#40414f] px-3 py-2 text-sm text-white placeholder-white/50 outline-none focus:border-white/40"
          />
          <button
            type="submit"
            disabled={status !== "ready" || !input.trim()}
            className="rounded-md px-3 py-2 text-sm font-medium text-white transition-colors disabled:opacity-40"
            style={{ backgroundColor: adapter.color }}
          >
            Send
          </button>
        </form>
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <div className="grid h-full grid-cols-2 grid-rows-2 gap-2 p-2">
      {adapters.map((adapter) => (
        <ChatPanel key={adapter.id} adapter={adapter} />
      ))}
    </div>
  );
}
