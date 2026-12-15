import type { ReactNode } from "react";
import type { ColorKey } from "@/data/types";
import { bgClass, cn } from "@/lib/cn";

interface ChipProps {
  children: ReactNode;
  /** Background color; white when omitted. */
  color?: ColorKey;
  shape?: "rect" | "pill";
  size?: "xs" | "sm";
  className?: string;
}

export function Chip({
  children,
  color,
  shape = "rect",
  size = "sm",
  className,
}: ChipProps) {
  return (
    <span
      className={cn(
        "inline-block border-[1.5px] border-ink font-bold",
        color ? bgClass[color] : "bg-white",
        shape === "pill" ? "rounded-full px-2.5 py-0.5" : "rounded-md px-2.5 py-1",
        size === "xs" ? "text-[11px]" : "text-xs",
        className,
      )}
    >
      {children}
    </span>
  );
}
