"use client";

import { useEffect, useState } from "react";

/**
 * Returns the id of the section currently in the middle band of the viewport.
 * Ids with no matching element yet (sections from later phases) are skipped.
 */
export function useScrollSpy(ids: readonly string[], fallback: string): string {
  const [active, setActive] = useState(fallback);
  const key = ids.join("|");

  useEffect(() => {
    const list = key.split("|");
    const elements = list
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    if (elements.length === 0) return;

    const visible = new Set<string>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visible.add(entry.target.id);
          else visible.delete(entry.target.id);
        }
        // last section (in page order) that crosses the band wins
        const current = list.filter((id) => visible.has(id)).pop();
        if (current) setActive(current);
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );
    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [key]);

  return active;
}
