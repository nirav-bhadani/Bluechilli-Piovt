import { NextRequest } from "next/server";
import { z } from "zod";
import { buildSystemPrompt } from "@/lib/knowledge";
import { rateLimit } from "@/lib/rate-limit";
import { siteConfig } from "@/lib/site";

export const runtime = "nodejs";

const messageSchema = z.object({
  role: z.enum(["user", "assistant"]),
  content: z.string().min(1).max(4000),
});

const bodySchema = z.object({
  messages: z.array(messageSchema).min(1).max(30),
});

const OPENROUTER_URL = "https://openrouter.ai/api/v1/chat/completions";

/** Shown instead of a blank bubble if the model returns no visible text twice. */
const EMPTY_REPLY =
  "Sorry, I couldn't put an answer together just then. Please ask again, or email us at " +
  siteConfig.email +
  ".";

function getIp(req: NextRequest) {
  const fwd = req.headers.get("x-forwarded-for");
  if (fwd) return fwd.split(",")[0]!.trim();
  return req.headers.get("x-real-ip") ?? "anonymous";
}

export async function POST(req: NextRequest) {
  const ip = getIp(req);
  const limit = rateLimit(ip);
  if (!limit.ok) {
    return new Response(
      JSON.stringify({ error: "Too many requests. Please slow down." }),
      { status: 429, headers: { "content-type": "application/json" } }
    );
  }

  let parsed;
  try {
    parsed = bodySchema.parse(await req.json());
  } catch {
    return new Response(JSON.stringify({ error: "Invalid request." }), {
      status: 400,
      headers: { "content-type": "application/json" },
    });
  }

  const apiKey = process.env.OPENROUTER_API_KEY;
  if (!apiKey) {
    return new Response(
      JSON.stringify({
        error: "The assistant isn't configured yet. Please email " + siteConfig.email + ".",
      }),
      { status: 503, headers: { "content-type": "application/json" } }
    );
  }

  const model = process.env.OPENROUTER_MODEL ?? "deepseek/deepseek-v4-flash";
  const fallback = process.env.OPENROUTER_FALLBACK_MODEL;
  const messages = [{ role: "system", content: buildSystemPrompt() }, ...parsed.messages];

  /** One streaming request to OpenRouter, trying `models` in order. */
  const ask = (models: string[]) =>
    fetch(OPENROUTER_URL, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "content-type": "application/json",
        "HTTP-Referer": siteConfig.url,
        "X-Title": siteConfig.name,
      },
      body: JSON.stringify({
        model: models[0],
        ...(models.length > 1 ? { models } : {}),
        stream: true,
        messages,
        temperature: 0.5,
        max_tokens: 900,
        // Without this the model sometimes answers in "thinking" mode, spends
        // the whole token budget on hidden reasoning and returns no visible
        // text (about 1 reply in 3 when measured), which left the chat blank.
        reasoning: { enabled: false },
      }),
    });

  let upstream: Response;
  try {
    upstream = await ask(fallback ? [model, fallback] : [model]);
  } catch {
    return new Response(
      JSON.stringify({
        error:
          "Couldn't reach the assistant service. Please check your connection and try again.",
      }),
      { status: 503, headers: { "content-type": "application/json" } }
    );
  }

  if (!upstream.ok || !upstream.body) {
    const detail = await upstream.text().catch(() => "");
    console.error("OpenRouter error", upstream.status, detail);
    return new Response(
      JSON.stringify({ error: "The assistant is busy right now. Please try again shortly." }),
      { status: 502, headers: { "content-type": "application/json" } }
    );
  }

  const encoder = new TextEncoder();

  const stream = new ReadableStream({
    async start(controller) {
      let sentText = false;

      /** Forward the visible text of one OpenRouter stream to the browser. */
      const forward = async (res: Response) => {
        const reader = res.body!.getReader();
        const decoder = new TextDecoder();
        let buffer = "";
        while (true) {
          const { done, value } = await reader.read();
          if (done) return;
          buffer += decoder.decode(value, { stream: true });
          const lines = buffer.split("\n");
          buffer = lines.pop() ?? "";
          for (const line of lines) {
            const trimmed = line.trim();
            if (!trimmed.startsWith("data:")) continue;
            const data = trimmed.slice(5).trim();
            if (data === "[DONE]") return;
            try {
              const token = JSON.parse(data).choices?.[0]?.delta?.content;
              if (token) {
                controller.enqueue(encoder.encode(token));
                sentText = true;
              }
            } catch {
              // ignore keep-alive / partial frames
            }
          }
        }
      };

      try {
        await forward(upstream);

        // Safety net: never leave the visitor with an empty reply. If nothing
        // visible came back, ask once more (on the fallback model if set).
        if (!sentText) {
          console.warn("OpenRouter returned an empty reply; retrying once");
          const retry = await ask([fallback ?? model]).catch(() => null);
          if (retry?.ok && retry.body) await forward(retry);
        }
        if (!sentText) controller.enqueue(encoder.encode(EMPTY_REPLY));
        controller.close();
      } catch {
        // Upstream dropped, or the visitor pressed Stop / left the page.
        try {
          if (!sentText) controller.enqueue(encoder.encode(EMPTY_REPLY));
          controller.close();
        } catch {
          // stream already closed by the browser
        }
      }
    },
  });

  return new Response(stream, {
    headers: {
      "content-type": "text/plain; charset=utf-8",
      "cache-control": "no-cache, no-transform",
    },
  });
}
