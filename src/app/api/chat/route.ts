import OpenAI from "openai";
import { buildSystemPrompt } from "@/lib/assistant-prompt";
import { validateMessages } from "@/lib/chat-limits";
import { checkRateLimit } from "@/lib/rate-limit";

function json(body: Record<string, string>, status: number, headers?: HeadersInit) {
  return Response.json(body, { status, headers: { "Cache-Control": "no-store", ...headers } });
}

const BUSY_MESSAGE = "Sorry, I couldn’t answer just now. Please try again in a moment.";

// Logs only status, code and message: never the key or request headers.
function logUpstreamError(where: string, err: unknown) {
  if (err instanceof OpenAI.APIError) {
    console.error(`[chat] upstream error (${where}): status=${err.status ?? "none"} code=${err.code ?? "none"} message=${err.message}`);
  } else {
    console.error(`[chat] error (${where}):`, err instanceof Error ? err.message : "unknown");
  }
}

function clientKey(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  return forwarded || request.headers.get("x-real-ip") || "unknown";
}

export async function POST(request: Request) {
  const apiKey = process.env.OPENAI_API_KEY;
  const model = process.env.OPENAI_MODEL;
  if (!apiKey || !model) {
    return json(
      {
        error: "not_configured",
        message:
          "Hafsa’s assistant isn’t switched on yet. Please check back soon, or use the Contact section below.",
      },
      503,
    );
  }

  const limit = checkRateLimit(clientKey(request));
  if (!limit.allowed) {
    return json(
      {
        error: "rate_limited",
        message: "You’re asking a lot of questions! Please wait a few minutes and try again.",
      },
      429,
      { "Retry-After": String(limit.retryAfterSeconds) },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return json({ error: "invalid", message: "That message could not be read." }, 400);
  }
  const parsed = validateMessages(body);
  if (!parsed.ok) {
    return json({ error: "invalid", message: parsed.message }, 400);
  }

  try {
    const reasoningEffort = process.env.OPENAI_REASONING_EFFORT?.trim() as
      | OpenAI.Chat.ChatCompletionCreateParamsStreaming["reasoning_effort"]
      | undefined;
    const client = new OpenAI({
      apiKey,
      baseURL: process.env.OPENAI_BASE_URL || undefined,
      maxRetries: 1,
      timeout: 25_000,
    });
    const startedAt = Date.now();
    const completion = await client.chat.completions.create({
      model,
      stream: true,
      ...(reasoningEffort ? { reasoning_effort: reasoningEffort } : {}),
      messages: [{ role: "system", content: buildSystemPrompt() }, ...parsed.messages],
    });

    const encoder = new TextEncoder();
    const stream = new ReadableStream<Uint8Array>({
      async start(controller) {
        let firstTokenMs: number | null = null;
        try {
          for await (const chunk of completion) {
            const text = chunk.choices[0]?.delta?.content;
            if (text) {
              firstTokenMs ??= Date.now() - startedAt;
              controller.enqueue(encoder.encode(text));
            }
          }
          controller.close();
          console.info(`[chat] ok: first token ${firstTokenMs ?? "none"} ms, total ${Date.now() - startedAt} ms`);
        } catch (err) {
          logUpstreamError("stream", err);
          controller.error(new Error("stream failed"));
        }
      },
      cancel() {
        completion.controller.abort();
      },
    });

    return new Response(stream, {
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "Cache-Control": "no-store",
        "X-Content-Type-Options": "nosniff",
      },
    });
  } catch (err) {
    logUpstreamError("request", err);
    if (err instanceof OpenAI.APIError && err.status === 429) {
      return json({ error: "busy", message: BUSY_MESSAGE }, 429);
    }
    return json({ error: "upstream", message: BUSY_MESSAGE }, 502);
  }
}
