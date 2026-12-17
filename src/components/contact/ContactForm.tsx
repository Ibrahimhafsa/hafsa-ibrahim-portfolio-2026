"use client";

import { useState, type FormEvent } from "react";
import { buildMailto } from "@/lib/contact-links";
import { Button } from "@/components/ui/Button";

const label = "text-xs font-extrabold tracking-wider";
const field =
  "min-h-11 rounded-md border-2 border-ink bg-white px-3 py-2.5 font-sans text-sm text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink";

/** "Drop a message" card. Opens the visitor's mail app with name and message filled in. */
export function ContactForm() {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    const href = buildMailto(
      `Portfolio message from ${name.trim()}`,
      `${message.trim()}\n\n${name.trim()}`,
    );
    if (href) window.location.href = href;
  }

  return (
    <form
      onSubmit={onSubmit}
      className="box-border flex max-w-[400px] flex-[1_1_320px] flex-col gap-3 rounded-lg border-2 border-yellow bg-white p-6 text-ink shadow-[5px_5px_0_#FFC72C]"
    >
      <h3 className="m-0 font-display text-[26px] font-normal uppercase">Drop a message</h3>
      <label htmlFor="cf-name" className={label}>
        NAME
      </label>
      <input
        id="cf-name"
        type="text"
        required
        autoComplete="name"
        placeholder="Your name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        className={field}
      />
      <label htmlFor="cf-msg" className={label}>
        MESSAGE
      </label>
      <textarea
        id="cf-msg"
        rows={4}
        required
        placeholder="Tell me about the problem"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        className={`${field} resize-y`}
      />
      <Button type="submit" variant="yellow" className="py-[13px]">
        Send message →
      </Button>
    </form>
  );
}
