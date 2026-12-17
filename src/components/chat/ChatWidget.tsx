"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import type { FormEvent, KeyboardEvent } from "react";
import { assistantKnowledge } from "@/data/assistant-knowledge";
import { MAX_HISTORY_MESSAGES, MAX_MESSAGE_CHARS } from "@/lib/chat-limits";
import { Robot } from "@/components/stickers/Robot";
import { ChatMessage } from "./ChatMessage";
import type { ChatRole } from "./ChatMessage";

interface Message {
  id: number;
  role: ChatRole;
  content: string;
}

const FALLBACK_ERROR = "Sorry, something went wrong. Please try again.";

export function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [notConfigured, setNotConfigured] = useState<string | null>(null);
  const [announcement, setAnnouncement] = useState("");

  const panelId = useId();
  const titleId = useId();
  const buttonRef = useRef<HTMLButtonElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const nextId = useRef(1);
  const abortRef = useRef<AbortController | null>(null);
  const wasOpen = useRef(false);

  // Focus moves into the panel when it opens and back to the button when it closes.
  useEffect(() => {
    if (open) {
      inputRef.current?.focus();
    } else if (wasOpen.current) {
      buttonRef.current?.focus();
    }
    wasOpen.current = open;
  }, [open]);

  useEffect(() => {
    const list = listRef.current;
    if (list) list.scrollTop = list.scrollHeight;
  }, [messages, open]);

  useEffect(() => () => abortRef.current?.abort(), []);

  const run = useCallback(async (history: Message[]) => {
    const assistantId = nextId.current++;
    setBusy(true);
    setMessages([...history, { id: assistantId, role: "assistant", content: "" }]);

    const payload = history
      .filter((m) => m.role !== "error")
      .slice(-MAX_HISTORY_MESSAGES)
      .map((m) => ({ role: m.role, content: m.content }));

    const fail = (text: string) => {
      setMessages([...history, { id: assistantId, role: "error", content: text }]);
    };

    const controller = new AbortController();
    abortRef.current = controller;

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: payload }),
        signal: controller.signal,
      });

      if (!res.ok || !res.body) {
        let error = "";
        let message = FALLBACK_ERROR;
        try {
          const data = (await res.json()) as { error?: string; message?: string };
          error = data.error ?? "";
          message = data.message ?? message;
        } catch {
          // keep the fallback message
        }
        if (error === "not_configured") {
          setNotConfigured(message);
          setMessages(history);
        } else {
          fail(message);
        }
        return;
      }

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let text = "";
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        text += decoder.decode(value, { stream: true });
        const current = text;
        setMessages([...history, { id: assistantId, role: "assistant", content: current }]);
      }
      text += decoder.decode();
      if (text.trim() === "") {
        fail(FALLBACK_ERROR);
      } else {
        setAnnouncement(text);
      }
    } catch (err) {
      if (err instanceof DOMException && err.name === "AbortError") return;
      fail(FALLBACK_ERROR);
    } finally {
      setBusy(false);
    }
  }, []);

  const send = useCallback(
    (raw: string) => {
      const text = raw.trim();
      if (!text || busy || notConfigured) return;
      const userMessage: Message = { id: nextId.current++, role: "user", content: text };
      setInput("");
      setAnnouncement("");
      void run([...messages.filter((m) => m.role !== "error"), userMessage]);
    },
    [busy, notConfigured, messages, run],
  );

  const retry = () => {
    // History without the error bubble already ends with the visitor's last question.
    const history = messages.filter((m) => m.role !== "error");
    if (history.length > 0 && !busy) void run(history);
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    send(input);
  };

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === "Escape") {
      e.stopPropagation();
      setOpen(false);
    }
  };

  const lastIndex = messages.length - 1;

  return (
    <>
      <button
        ref={buttonRef}
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-label={open ? "Close Hafsa’s assistant" : "Open Hafsa’s assistant"}
        aria-expanded={open}
        aria-controls={panelId}
        className="fixed bottom-4 right-4 z-50 flex size-16 items-center justify-center rounded-full border-2 border-ink bg-yellow shadow-hard transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink motion-reduce:transition-none md:bottom-6 md:right-6"
      >
        <Robot variant="hero" width={40} height={43} />
      </button>

      {open ? (
        <div
          id={panelId}
          role="dialog"
          aria-labelledby={titleId}
          onKeyDown={onKeyDown}
          className="fixed bottom-24 left-3 right-3 z-50 flex max-h-[min(36rem,calc(100svh-7.5rem))] flex-col overflow-hidden rounded-2xl border-2 border-ink bg-card shadow-hard-lg md:bottom-28 md:left-auto md:right-6 md:w-[380px]"
        >
          <div className="flex items-center justify-between gap-3 border-b-2 border-ink bg-yellow px-4 py-2">
            <h2 id={titleId} className="font-hand text-[26px] font-bold leading-none">
              {assistantKnowledge.assistantName}
            </h2>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close chat"
              className="flex size-11 items-center justify-center rounded-full border-2 border-ink bg-white text-[18px] font-bold leading-none shadow-hard-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
            >
              <span aria-hidden="true">×</span>
            </button>
          </div>

          <div ref={listRef} className="flex min-h-40 flex-1 flex-col gap-3 overflow-y-auto p-4">
            <ChatMessage
              role="assistant"
              content="Hi! I can tell you about Hafsa’s work, projects and skills. What would you like to know?"
            />
            {messages.length === 0 && !notConfigured ? (
              <ul className="flex flex-wrap gap-2" aria-label="Suggested questions">
                {assistantKnowledge.suggestedQuestions.map((q) => (
                  <li key={q}>
                    <button
                      type="button"
                      onClick={() => send(q)}
                      disabled={busy}
                      className="min-h-11 rounded-full border-[1.5px] border-ink bg-mint px-3.5 text-[13px] font-bold shadow-hard-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink disabled:opacity-60"
                    >
                      {q}
                    </button>
                  </li>
                ))}
              </ul>
            ) : null}
            {messages.map((m, i) => (
              <ChatMessage
                key={m.id}
                role={m.role}
                content={m.content}
                pending={busy && i === lastIndex && m.role === "assistant"}
                onRetry={m.role === "error" && i === lastIndex ? retry : undefined}
              />
            ))}
            {notConfigured ? (
              <div
                role="status"
                className="rounded-xl border-2 border-dashed border-ink bg-note-yellow p-3 text-[14px] leading-snug"
              >
                <p className="font-hand text-[22px] font-bold leading-none">Not set up yet</p>
                <p className="mt-1">{notConfigured}</p>
                <a
                  href="#contact"
                  onClick={() => setOpen(false)}
                  className="mt-2 inline-flex min-h-11 items-center font-bold underline underline-offset-2"
                >
                  Go to Contact
                </a>
              </div>
            ) : null}
          </div>

          <form onSubmit={onSubmit} className="flex items-center gap-2 border-t-2 border-ink bg-paper p-3">
            <label htmlFor={`${panelId}-input`} className="sr-only">
              Ask about Hafsa
            </label>
            <input
              id={`${panelId}-input`}
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              maxLength={MAX_MESSAGE_CHARS}
              disabled={Boolean(notConfigured)}
              placeholder="Ask about Hafsa…"
              autoComplete="off"
              className="min-h-11 min-w-0 flex-1 rounded-full border-2 border-ink bg-white px-4 text-[14px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink disabled:opacity-60"
            />
            <button
              type="submit"
              aria-label="Send message"
              disabled={busy || input.trim() === "" || Boolean(notConfigured)}
              className="flex size-11 shrink-0 items-center justify-center rounded-full border-2 border-ink bg-coral shadow-hard-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink disabled:opacity-50"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#141414" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
                <path d="M4 12h15M13 5l7 7-7 7" />
              </svg>
            </button>
          </form>
          {input.length >= MAX_MESSAGE_CHARS - 50 ? (
            <p className="bg-paper px-4 pb-2 text-right text-[12px] text-muted">
              {input.length}/{MAX_MESSAGE_CHARS}
            </p>
          ) : null}
        </div>
      ) : null}

      <div className="sr-only" aria-live="polite" role="status">
        {announcement}
      </div>
    </>
  );
}
