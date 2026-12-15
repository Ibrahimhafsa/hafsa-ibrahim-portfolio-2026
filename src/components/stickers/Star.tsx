import type { StickerProps } from "./types";

export function Star({ width = 46, height = 46, className, style }: StickerProps) {
  return (
    <svg
      className={className}
      style={style}
      width={width}
      height={height}
      viewBox="0 0 46 46"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M23 2 C25 17 29 21 44 23 C29 25 25 29 23 44 C21 29 17 25 2 23 C17 21 21 17 23 2 Z"
        fill="#2FB36B"
        stroke="#141414"
        strokeWidth="3"
        strokeLinejoin="round"
      />
    </svg>
  );
}
