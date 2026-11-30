"use client";

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { ChatPanel } from "./chat-panel";
import { hydrateStore } from "./chat-store";

export function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [pendingPrompt, setPendingPrompt] = useState<string | null>(null);
  const [startOnRecent, setStartOnRecent] = useState(false);

  useEffect(() => {
    hydrateStore();
  }, []);

  useEffect(() => {
    const onOpen = (e: Event) => {
      const detail = (e as CustomEvent<{ prompt?: string; recent?: boolean }>).detail ?? {};
      if (detail.prompt) setPendingPrompt(detail.prompt);
      setStartOnRecent(!!detail.recent);
      setOpen(true);
    };
    window.addEventListener("openChat", onOpen);
    return () => window.removeEventListener("openChat", onOpen);
  }, []);

  // Hide the pill while the hero chat card sits in the bottom strip of the
  // viewport, so it never covers the card's composer. It returns on scroll.
  const [overHeroChat, setOverHeroChat] = useState(false);
  useEffect(() => {
    const card = document.querySelector("[data-hero-chat]");
    if (!card) return;
    const io = new IntersectionObserver(([entry]) => setOverHeroChat(entry.isIntersecting), {
      rootMargin: "-82% 0px 0px 0px",
    });
    io.observe(card);
    return () => io.disconnect();
  }, []);

  const close = useCallback(() => setOpen(false), []);
  const consumePrompt = useCallback(() => setPendingPrompt(null), []);

  return (
    <>
      <AnimatePresence>
        {open && (
          <motion.div
            key="chat-backdrop"
            aria-hidden="true"
            onClick={close}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[169] bg-ink-deep/55 backdrop-blur-md"
          />
        )}
        {open && (
          <ChatPanel
            key="chat-panel"
            onClose={close}
            initialPrompt={pendingPrompt}
            onPromptConsumed={consumePrompt}
            initialRecent={startOnRecent}
          />
        )}
      </AnimatePresence>

      {/* Floating "Ask the AI" pill (the open panel has its own close button) */}
      <AnimatePresence>
        {!open && !overHeroChat && (
          <motion.button
            key="chat-pill"
            type="button"
            onClick={() => {
              setStartOnRecent(false);
              setOpen(true);
            }}
            aria-label="Ask the AI: open the Pivot assistant"
            initial={{ y: 24, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 24, opacity: 0, transition: { duration: 0.2 } }}
            transition={{ type: "spring", stiffness: 260, damping: 22 }}
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.98 }}
            className="pv-chat fixed bottom-5 right-5 z-[171] flex items-center gap-2.5 rounded-pill bg-orange py-1.5 pl-1.5 pr-5 text-ink-deep shadow-premium transition-colors hover:bg-orange-hover sm:bottom-6 sm:right-6"
          >
            <span className="relative grid h-10 w-10 shrink-0 place-items-center rounded-full bg-ink text-white">
              <MessageCircle className="h-5 w-5" />
              <span className="absolute -right-0.5 -top-0.5 h-3 w-3 rounded-full border-2 border-orange bg-brand" />
            </span>
            <span className="text-[0.95rem] font-bold">Ask the AI</span>
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
}
