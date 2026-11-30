"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ChevronRight, History, Maximize2, Plus } from "lucide-react";
import { pivot } from "@/lib/site";
import { cn } from "@/lib/utils";
import { AssistantAvatar } from "./assistant-avatar";
import { ChatMessage } from "./chat-message";
import { Composer } from "./composer";
import { createThread } from "./chat-store";
import { openChat } from "./open-chat";
import { HERO_SUGGESTIONS } from "./prompts";
import { useChat } from "./use-chat";

const headerButton =
  "flex h-9 shrink-0 items-center gap-1.5 rounded-pill border border-line bg-white px-3 text-[0.8rem] font-semibold text-ink transition-colors hover:border-ink/40 hover:bg-surface";

/**
 * Inline assistant card for the hero. Replies stream right here in the card;
 * "Recent", the expand button and the floating pill open the full-screen
 * panel, which continues the same conversation.
 */
export function HeroChat() {
  const [value, setValue] = useState("");
  const { messages, send, stop, isStreaming, activeThread } = useChat();
  const scrollRef = useRef<HTMLDivElement>(null);

  const empty = messages.length === 0;

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages]);

  const submit = () => {
    const q = value.trim();
    if (!q) return;
    send(q);
    setValue("");
  };

  return (
    <div
      data-hero-chat
      className={cn(
        "pv-chat flex h-[36rem] w-full flex-col overflow-hidden rounded-[1.25rem] bg-white text-ink shadow-premium",
        // On small screens the welcome state sizes to its content.
        empty && "max-[1023px]:h-auto"
      )}
    >
      {/* Header */}
      <div className="flex items-center gap-2.5 border-b border-line px-4 py-3 sm:px-5">
        <AssistantAvatar size="md" />
        <p className="min-w-0 flex-1 truncate text-[0.95rem] font-semibold text-ink">
          {empty ? "New conversation" : activeThread?.title || "New conversation"}
        </p>
        <button
          type="button"
          onClick={() => openChat({ recent: true })}
          aria-label="Recent chats"
          className={headerButton}
        >
          <History className="h-4 w-4" />
          <span className="hidden min-[420px]:inline">Recent</span>
        </button>
        <button
          type="button"
          onClick={() => {
            createThread();
            setValue("");
          }}
          aria-label="New chat"
          className={headerButton}
        >
          <Plus className="h-4 w-4" />
          <span className="hidden min-[420px]:inline">New chat</span>
        </button>
        <button
          type="button"
          onClick={() => openChat()}
          aria-label="Open full-screen chat"
          title="Open full-screen chat"
          className="grid h-9 w-9 shrink-0 place-items-center rounded-full text-ink transition-colors hover:bg-surface"
        >
          <Maximize2 className="h-4 w-4" />
        </button>
      </div>

      {/* Body: welcome + suggestions, or the inline conversation */}
      {empty ? (
        <div className="flex flex-1 flex-col overflow-y-auto px-5 py-6 sm:px-8">
          <div className="mt-auto flex flex-col items-center text-center">
            <AssistantAvatar size="lg" />
            <p className="mt-4 text-[0.72rem] font-bold uppercase tracking-[0.2em] text-brand-dark">
              Pivot AI
            </p>
            <h2 className="mt-2 font-display text-[1.6rem] font-bold leading-tight text-ink">
              What would you like to know?
            </h2>
            <p className="mt-2 max-w-md text-[0.9rem] leading-relaxed text-mute">
              Hi! I&apos;m the Pivot assistant. Ask me about our schools, admissions, consultations
              or careers.
            </p>
          </div>

          <div className="mb-auto mt-6 grid gap-2.5 min-[460px]:grid-cols-2">
            {HERO_SUGGESTIONS.map((s) => (
              <motion.button
                key={s.label}
                type="button"
                onClick={() => send(s.label)}
                whileTap={{ scale: 0.98 }}
                className="group flex items-center gap-3 rounded-xl border border-line bg-white px-3.5 py-3 text-left transition-all hover:border-sky-dark/50 hover:shadow-soft"
              >
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-sky-soft text-sky-dark transition-colors group-hover:bg-ink group-hover:text-white">
                  <s.icon className="h-4.5 w-4.5" />
                </span>
                <span className="flex-1 text-[0.84rem] font-semibold leading-snug text-ink">
                  {s.label}
                </span>
                <ChevronRight className="h-4 w-4 text-mute transition-colors group-hover:text-ink" />
              </motion.button>
            ))}
          </div>
        </div>
      ) : (
        <div
          ref={scrollRef}
          className="flex flex-1 flex-col gap-4 overflow-y-auto bg-surface/70 px-4 py-5"
        >
          {messages.map((m) => (
            <ChatMessage key={m.id} message={m} />
          ))}
        </div>
      )}

      {/* Composer */}
      <div className="border-t border-line px-4 pb-3 pt-3.5 sm:px-5">
        <Composer
          value={value}
          onChange={setValue}
          onSubmit={submit}
          onStop={stop}
          isStreaming={isStreaming}
          placeholder="Type your question…"
        />
        <p className="mt-2.5 text-center text-[0.7rem] leading-relaxed text-mute">
          AI can make mistakes. Please don&apos;t share personal or sensitive details.{" "}
          <a href={pivot("/privacy-policy/")} className="font-semibold text-ink underline">
            Privacy policy
          </a>
        </p>
      </div>
    </div>
  );
}
