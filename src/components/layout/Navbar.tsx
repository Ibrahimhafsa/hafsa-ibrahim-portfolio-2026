"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";
import { useScrollSpy } from "@/lib/use-scroll-spy";

// Work, Experience and Skills sections arrive in later phases; clicking those
// links before then is a harmless hash change (no matching element).
const links = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "work", label: "Work" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
] as const;

const ids = links.map((l) => l.id);

export function Navbar() {
  const active = useScrollSpy(ids, "home");
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const wrapRef = useRef<HTMLElement>(null);

  const close = useCallback((returnFocus: boolean) => {
    setOpen(false);
    if (returnFocus) buttonRef.current?.focus();
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close(true);
    };
    const onPointer = (e: PointerEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) close(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [open, close]);

  return (
    <header
      ref={wrapRef}
      className="relative z-30 mx-auto flex max-w-[1320px] flex-wrap items-center justify-between gap-3 px-[18px] py-3.5 md:px-6 md:py-[18px]"
    >
      <a
        href="#home"
        aria-label="Hafsa Ibrahim, home"
        className="flex items-center gap-2.5 text-ink no-underline hover:text-link-hover"
      >
        <span
          aria-hidden="true"
          className="box-border flex size-11 shrink-0 items-center justify-center rounded-full border-[3px] border-ink bg-green font-display text-base text-ink shadow-hard-sm md:size-[46px] md:text-[17px]"
        >
          HI
        </span>
        <span aria-hidden="true" className="hidden whitespace-nowrap text-[15px] font-extrabold min-[380px]:inline">
          Hafsa Ibrahim
        </span>
      </a>

      <nav
        aria-label="Main"
        className="hidden flex-wrap gap-0.5 rounded-full border-2 border-ink bg-white p-1 shadow-hard-sm md:flex"
      >
        {links.map((l) => (
          <a
            key={l.id}
            href={`#${l.id}`}
            aria-current={active === l.id ? "location" : undefined}
            className={cn(
              "rounded-full px-4 py-2.5 text-sm text-ink no-underline hover:text-link-hover",
              active === l.id ? "bg-yellow font-bold" : "font-semibold",
            )}
          >
            {l.label}
          </a>
        ))}
      </nav>

      <div className="flex items-center gap-2">
        <a
          href="#contact"
          className="flex min-h-11 items-center rounded-full border-2 border-ink bg-yellow px-3.5 text-[13px] font-bold text-ink no-underline shadow-hard-sm hover:text-link-hover md:px-5 md:text-sm"
        >
          Let’s talk
        </a>
        <button
          ref={buttonRef}
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((o) => !o)}
          className="flex size-11 cursor-pointer items-center justify-center rounded-full border-2 border-ink bg-white md:hidden"
        >
          <svg width="18" height="14" viewBox="0 0 18 14" aria-hidden="true" focusable="false">
            {open ? (
              <path d="M2 1l14 12M16 1L2 13" stroke="#141414" strokeWidth="2.5" strokeLinecap="round" />
            ) : (
              <path d="M1 2h16M1 7h16M1 12h16" stroke="#141414" strokeWidth="2.5" strokeLinecap="round" />
            )}
          </svg>
        </button>
      </div>

      {open && (
        <nav
          id="mobile-menu"
          aria-label="Mobile"
          className="absolute inset-x-[18px] top-full z-40 -mt-1 flex flex-col gap-1 rounded-xl border-2 border-ink bg-white p-2 shadow-hard md:hidden"
        >
          {links.map((l) => (
            <a
              key={l.id}
              href={`#${l.id}`}
              onClick={() => close(false)}
              aria-current={active === l.id ? "location" : undefined}
              className={cn(
                "flex min-h-11 items-center rounded-lg border-2 px-4 text-base text-ink no-underline hover:text-link-hover",
                active === l.id
                  ? "border-ink bg-yellow font-bold"
                  : "border-transparent font-semibold",
              )}
            >
              {l.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
