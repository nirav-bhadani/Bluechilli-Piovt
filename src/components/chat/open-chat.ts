/**
 * Opens the full-screen Pivot AI panel. Optionally seeds it with a starting
 * prompt (sent automatically on open) or opens it on the recent chats list.
 */
export function openChat(options: { prompt?: string; recent?: boolean } = {}) {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent("openChat", { detail: options }));
}
