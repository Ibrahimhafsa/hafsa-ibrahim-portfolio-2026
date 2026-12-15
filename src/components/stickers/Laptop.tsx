import type { StickerProps } from "./types";

interface LaptopProps extends StickerProps {
  /** "hero" = blue laptop with yellow base; "work" = green laptop with coral base. */
  variant?: "hero" | "work";
}

export function Laptop({
  variant = "hero",
  width = 132,
  height = 104,
  className,
  style,
}: LaptopProps) {
  const isHero = variant === "hero";
  return (
    <svg
      className={className}
      style={style}
      width={width}
      height={height}
      viewBox="0 0 96 76"
      aria-hidden="true"
      focusable="false"
    >
      <g
        stroke="#141414"
        strokeWidth="3"
        strokeLinejoin="round"
        strokeLinecap="round"
      >
        <rect x="16" y="6" width="64" height="46" rx="6" fill={isHero ? "#9CC8FF" : "#8EE3A8"} />
        <rect x="23" y="13" width="50" height="31" rx="3" fill="#141414" />
        <path d="M30 23 l6 5 -6 5" stroke={isHero ? "#8EE3A8" : "#FFC72C"} fill="none" />
        <path d="M41 33 h14" stroke={isHero ? "#FFC72C" : "#FF9EC7"} />
        <path d="M5 57 h86 l-7 11 h-72 z" fill={isHero ? "#FFC72C" : "#FF6B4A"} />
      </g>
    </svg>
  );
}
