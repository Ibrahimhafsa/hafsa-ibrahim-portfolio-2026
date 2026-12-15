import type { StickerProps } from "./types";

export function Bolt({ width = 54, height = 70, className, style }: StickerProps) {
  return (
    <svg
      className={className}
      style={style}
      width={width}
      height={height}
      viewBox="0 0 54 70"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M32 3 L8 40 H26 L20 67 L46 28 H28 Z"
        fill="#FF6B4A"
        stroke="#141414"
        strokeWidth="3"
        strokeLinejoin="round"
      />
    </svg>
  );
}
