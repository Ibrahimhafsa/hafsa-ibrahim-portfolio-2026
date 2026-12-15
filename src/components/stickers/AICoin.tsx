import type { StickerProps } from "./types";

export function AICoin({ width = 76, height = 76, className, style }: StickerProps) {
  return (
    <svg
      className={className}
      style={style}
      width={width}
      height={height}
      viewBox="0 0 64 64"
      aria-hidden="true"
      focusable="false"
    >
      <g stroke="#141414" strokeWidth="3">
        <circle cx="32" cy="32" r="28" fill="#FFC72C" />
        <circle cx="32" cy="32" r="20" fill="none" strokeDasharray="4 4" />
      </g>
      <text
        x="32"
        y="40"
        textAnchor="middle"
        fontFamily="var(--font-anton), sans-serif"
        fontSize="22"
        fill="#141414"
      >
        AI
      </text>
    </svg>
  );
}
