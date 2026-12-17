/** Shared chat limits and request validation (used by the route and the widget). */
export const MAX_MESSAGE_CHARS = 500;
export const MAX_HISTORY_MESSAGES = 10;
export const RATE_LIMIT_REQUESTS = 20;
export const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;

export interface ChatMessageInput {
  role: "user" | "assistant";
  content: string;
}

export type ValidationResult =
  | { ok: true; messages: ChatMessageInput[] }
  | { ok: false; message: string };

/** Checks an unknown request body and keeps only the last N messages. */
export function validateMessages(body: unknown): ValidationResult {
  const raw =
    typeof body === "object" && body !== null
      ? (body as { messages?: unknown }).messages
      : undefined;

  if (!Array.isArray(raw) || raw.length === 0) {
    return { ok: false, message: "Please type a question first." };
  }

  const messages: ChatMessageInput[] = [];
  for (const item of raw) {
    if (typeof item !== "object" || item === null) {
      return { ok: false, message: "That message could not be read." };
    }
    const { role, content } = item as { role?: unknown; content?: unknown };
    if ((role !== "user" && role !== "assistant") || typeof content !== "string") {
      return { ok: false, message: "That message could not be read." };
    }
    const trimmed = content.trim();
    if (trimmed.length === 0) {
      return { ok: false, message: "Please type a question first." };
    }
    if (trimmed.length > MAX_MESSAGE_CHARS) {
      return {
        ok: false,
        message: `Please keep messages under ${MAX_MESSAGE_CHARS} characters.`,
      };
    }
    messages.push({ role, content: trimmed });
  }

  const recent = messages.slice(-MAX_HISTORY_MESSAGES);
  if (recent[recent.length - 1].role !== "user") {
    return { ok: false, message: "Please type a question first." };
  }
  return { ok: true, messages: recent };
}
