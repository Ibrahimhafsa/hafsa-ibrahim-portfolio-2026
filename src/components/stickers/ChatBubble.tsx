import type { StickerProps } from "./types";

export function ChatBubble({ width = 70, height = 60, className, style }: StickerProps) {
  return (
    <svg
      className={className}
      style={style}
      width={width}
      height={height}
      viewBox="0 0 70 60"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M8 6 h54 a6 6 0 0 1 6 6 v26 a6 6 0 0 1 -6 6 h-30 l-14 12 v-12 h-10 a6 6 0 0 1 -6 -6 v-26 a6 6 0 0 1 6 -6 z"
        fill="#FF9EC7"
        stroke="#141414"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <circle cx="22" cy="25" r="3.5" fill="#141414" />
      <circle cx="35" cy="25" r="3.5" fill="#141414" />
      <circle cx="48" cy="25" r="3.5" fill="#141414" />
    </svg>
  );
}
