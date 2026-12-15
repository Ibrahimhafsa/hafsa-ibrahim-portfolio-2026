import type { StickerProps } from "./types";

export function Plug({ width = 64, height = 74, className, style }: StickerProps) {
  return (
    <svg
      className={className}
      style={style}
      width={width}
      height={height}
      viewBox="0 0 64 74"
      aria-hidden="true"
      focusable="false"
    >
      <g
        stroke="#141414"
        strokeWidth="3"
        strokeLinejoin="round"
        strokeLinecap="round"
      >
        <path d="M22 4v14M42 4v14" />
        <path d="M12 18h40v14a20 20 0 0 1-40 0z" fill="#9CC8FF" />
        <path d="M32 52v18" />
        <circle cx="32" cy="34" r="4" fill="#FFC72C" />
      </g>
    </svg>
  );
}
