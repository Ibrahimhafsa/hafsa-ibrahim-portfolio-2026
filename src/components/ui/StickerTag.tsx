import type { ColorKey } from "@/data/types";
import { bgClass, cn } from "@/lib/cn";

interface StickerTagProps {
  label: string;
  color: ColorKey;
  /** Rotation in degrees (the spec uses −9° to +7°). */
  rotate?: number;
  /** hand = Caveat sticker tag; badge = small uppercase Inter badge. */
  variant?: "hand" | "badge";
  className?: string;
}

export function StickerTag({
  label,
  color,
  rotate = 0,
  variant = "hand",
  className,
}: StickerTagProps) {
  return (
    <span
      className={cn(
        "inline-block whitespace-nowrap border-2 border-ink shadow-hard-sm",
        bgClass[color],
        variant === "hand"
          ? "rounded-lg px-3 py-1.5 font-hand text-[22px] font-bold leading-tight"
          : "rounded-md px-3 py-1 text-[13px] font-extrabold uppercase tracking-wider",
        className,
      )}
      style={{ transform: `rotate(${rotate}deg)` }}
    >
      {label}
    </span>
  );
}
