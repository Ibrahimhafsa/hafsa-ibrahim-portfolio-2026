import { cn } from "@/lib/cn";

export type ChatRole = "user" | "assistant" | "error";

interface ChatMessageProps {
  role: ChatRole;
  content: string;
  pending?: boolean;
  onRetry?: () => void;
}

/** One chat bubble: visitor on the right, assistant and errors on the left. */
export function ChatMessage({ role, content, pending, onRetry }: ChatMessageProps) {
  const isUser = role === "user";
  return (
    <div className={cn("flex", isUser ? "justify-end" : "justify-start")}>
      <div
        className={cn(
          "max-w-[85%] whitespace-pre-wrap break-words rounded-2xl border-2 border-ink px-3.5 py-2 text-[14px] leading-snug shadow-hard-sm",
          isUser && "rounded-br-sm bg-yellow text-ink",
          role === "assistant" && "rounded-bl-sm bg-white text-body",
          role === "error" && "rounded-bl-sm bg-peach text-ink",
        )}
      >
        {pending && content === "" ? (
          <span className="flex items-center gap-1 py-1" aria-label="Typing">
            <span className="size-1.5 animate-blink rounded-full bg-ink" />
            <span className="size-1.5 animate-blink rounded-full bg-ink [animation-delay:200ms]" />
            <span className="size-1.5 animate-blink rounded-full bg-ink [animation-delay:400ms]" />
          </span>
        ) : (
          content
        )}
        {role === "error" && onRetry ? (
          <button
            type="button"
            onClick={onRetry}
            className="mt-2 block min-h-11 rounded-full border-2 border-ink bg-white px-4 text-[13px] font-bold shadow-hard-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
          >
            Try again
          </button>
        ) : null}
      </div>
    </div>
  );
}
