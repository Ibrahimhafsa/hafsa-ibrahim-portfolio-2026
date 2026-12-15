"use client";

import { Children, useRef, useState, type KeyboardEvent, type ReactNode, type TouchEvent } from "react";
import { cn } from "@/lib/cn";

interface WorkCarouselProps {
  /** One server-rendered ProjectCard per project. */
  children: ReactNode;
  /** Project titles, same order as the children (dot labels, live announcement). */
  titles: string[];
}

const SWIPE_PX = 50;

/** One card at a time. Inactive slides are inert, so keyboard focus never reaches them. */
export function WorkCarousel({ children, titles }: WorkCarouselProps) {
  const slides = Children.toArray(children);
  const total = slides.length;
  const [index, setIndex] = useState(0);
  const touch = useRef<{ x: number; y: number } | null>(null);

  const go = (i: number) => setIndex(Math.max(0, Math.min(total - 1, i)));
  const pad = (n: number) => String(n).padStart(2, "0");

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === "ArrowLeft") go(index - 1);
    if (e.key === "ArrowRight") go(index + 1);
  };
  const onTouchStart = (e: TouchEvent) => {
    const t = e.touches[0];
    touch.current = { x: t.clientX, y: t.clientY };
  };
  const onTouchEnd = (e: TouchEvent) => {
    const start = touch.current;
    touch.current = null;
    if (!start) return;
    const t = e.changedTouches[0];
    const dx = t.clientX - start.x;
    const dy = t.clientY - start.y;
    if (Math.abs(dx) > SWIPE_PX && Math.abs(dx) > Math.abs(dy) * 1.5) go(index + (dx < 0 ? 1 : -1));
  };

  return (
    <div role="region" aria-roledescription="carousel" aria-label="Selected projects" onKeyDown={onKeyDown}>
      <div
        className="mx-auto grid max-w-[940px] overflow-x-clip px-2.5 pb-2.5"
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
      >
        {slides.map((slide, i) => {
          const active = i === index;
          return (
            <div
              key={i}
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${total}: ${titles[i]}`}
              aria-hidden={active ? undefined : true}
              inert={!active}
              className={cn(
                "col-start-1 row-start-1 transition-[transform,opacity] duration-500 ease-[cubic-bezier(.2,.8,.2,1)] motion-reduce:transition-none",
                active ? "opacity-100" : "pointer-events-none opacity-0",
              )}
              style={{ transform: active ? "none" : `translateX(${i < index ? -32 : 32}px)` }}
            >
              {slide}
            </div>
          );
        })}
      </div>

      <p className="sr-only" aria-live="polite">
        {`Project ${index + 1} of ${total}: ${titles[index]}`}
      </p>

      <div className="mt-6 flex flex-wrap items-center justify-center gap-3.5">
        <button
          type="button"
          aria-label="Previous project"
          disabled={index === 0}
          onClick={() => go(index - 1)}
          className="size-11 cursor-pointer rounded-full border-2 border-ink bg-paper text-lg font-bold text-ink disabled:cursor-default disabled:opacity-40"
        >
          ←
        </button>
        <div className="flex items-center gap-1">
          {titles.map((title, i) => (
            <button
              key={title}
              type="button"
              aria-label={`Go to project ${i + 1}, ${title}`}
              aria-current={i === index ? "true" : undefined}
              onClick={() => go(i)}
              className="flex h-11 w-7 cursor-pointer items-center justify-center border-0 bg-transparent p-0"
            >
              <span
                className={cn(
                  "box-border h-2.5 rounded-md border-2 border-ink transition-[width] duration-300 motion-reduce:transition-none",
                  i === index ? "w-[26px] bg-ink" : "w-2.5 bg-transparent",
                )}
              />
            </button>
          ))}
        </div>
        <button
          type="button"
          aria-label="Next project"
          disabled={index === total - 1}
          onClick={() => go(index + 1)}
          className="size-11 cursor-pointer rounded-full border-2 border-ink bg-ink text-lg font-bold text-yellow disabled:cursor-default disabled:opacity-40"
        >
          →
        </button>
      </div>

      <div className="mt-2 flex flex-col items-center gap-1 md:hidden" aria-hidden="true">
        <span className="text-[13px] font-bold">
          {pad(index + 1)} / {pad(total)}
        </span>
        <span className="font-hand text-xl font-bold">swipe to flip the pages →</span>
      </div>
    </div>
  );
}
