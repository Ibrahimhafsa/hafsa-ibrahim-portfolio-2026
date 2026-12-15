import type { ColorKey } from "@/data/types";
import { bgClass, cn } from "@/lib/cn";

interface SectionHeadingProps {
  /** Plain text before the highlighted word, e.g. "What I ". */
  before: string;
  /** The word in the rotated, bordered highlight box. */
  highlight: string;
  highlightColor?: ColorKey;
  /** Highlight rotation in degrees. */
  rotate?: number;
  /** Tailwind size classes; defaults to the "What I do" size. */
  sizeClassName?: string;
  id?: string;
  className?: string;
}

export function SectionHeading({
  before,
  highlight,
  highlightColor = "yellow",
  rotate = -2,
  sizeClassName = "text-[clamp(52px,7vw,84px)]",
  id,
  className,
}: SectionHeadingProps) {
  return (
    <h2
      id={id}
      className={cn(
        "m-0 font-display font-normal uppercase leading-none",
        sizeClassName,
        className,
      )}
    >
      {before}
      <span
        className={cn(
          "inline-block border-[3px] border-ink px-3",
          bgClass[highlightColor],
        )}
        style={{ transform: `rotate(${rotate}deg)` }}
      >
        {highlight}
      </span>
    </h2>
  );
}
