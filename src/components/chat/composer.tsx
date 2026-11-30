"use client";

import { Send, Square } from "lucide-react";
import { cn } from "@/lib/utils";
import { Attach } from "./attach";

/** Message input shared by the hero card and the full chat panel. */
export function Composer({
  value,
  onChange,
  onSubmit,
  onStop,
  isStreaming,
  placeholder,
  className,
}: {
  value: string;
  onChange: (value: string) => void;
  onSubmit: () => void;
  onStop: () => void;
  isStreaming: boolean;
  placeholder: string;
  className?: string;
}) {
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit();
      }}
      className={cn("flex items-end gap-2", className)}
    >
      <Attach onAttach={(name) => onChange(value ? `${value} [${name}]` : `[${name}] `)} />
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            onSubmit();
          }
        }}
        rows={1}
        placeholder={placeholder}
        aria-label="Message Pivot AI"
        className="max-h-28 min-h-[2.75rem] min-w-0 flex-1 resize-none rounded-xl border border-line bg-white px-3.5 py-2.5 text-[0.95rem] leading-snug text-ink shadow-xs transition-colors placeholder:text-mute focus:border-sky-dark focus:ring-2 focus:ring-sky/25"
      />
      {isStreaming ? (
        <button
          type="button"
          onClick={onStop}
          aria-label="Stop"
          className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-ink text-white transition-colors hover:bg-ink-deep"
        >
          <Square className="h-4 w-4 fill-current" />
        </button>
      ) : (
        <button
          type="submit"
          disabled={!value.trim()}
          aria-label="Send"
          className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-orange text-ink-deep transition-colors hover:bg-orange-hover disabled:opacity-50 disabled:hover:bg-orange"
        >
          <Send className="h-4.5 w-4.5" />
        </button>
      )}
    </form>
  );
}
