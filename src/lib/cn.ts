import type { ColorKey } from "@/data/types";

type ClassPart = string | false | null | undefined;

/** Joins class names, skipping falsy values. */
export function cn(...parts: ClassPart[]): string {
  return parts.filter(Boolean).join(" ");
}

// Full class strings are written out so Tailwind's scanner can see them.
export const bgClass: Record<ColorKey, string> = {
  yellow: "bg-yellow",
  coral: "bg-coral",
  green: "bg-green",
  mint: "bg-mint",
  sky: "bg-sky",
  pink: "bg-pink",
  lilac: "bg-lilac",
  peach: "bg-peach",
  "note-yellow": "bg-note-yellow",
  "note-green": "bg-note-green",
  "note-lilac": "bg-note-lilac",
  violet: "bg-violet",
};

export const textClass: Record<ColorKey, string> = {
  yellow: "text-yellow",
  coral: "text-coral",
  green: "text-green",
  mint: "text-mint",
  sky: "text-sky",
  pink: "text-pink",
  lilac: "text-lilac",
  peach: "text-peach",
  "note-yellow": "text-note-yellow",
  "note-green": "text-note-green",
  "note-lilac": "text-note-lilac",
  violet: "text-violet",
};
