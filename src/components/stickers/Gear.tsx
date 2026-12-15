import type { StickerProps } from "./types";

export function Gear({ width = 62, height = 62, className, style }: StickerProps) {
  return (
    <svg
      className={className}
      style={style}
      width={width}
      height={height}
      viewBox="0 0 62 62"
      aria-hidden="true"
      focusable="false"
    >
      <g stroke="#141414" strokeWidth="3" strokeLinejoin="round">
        <path
          d="M27 3h8l2 8 6 3 7-4 6 6-4 7 3 6 8 2v8l-8 2-3 6 4 7-6 6-7-4-6 3-2 8h-8l-2-8-6-3-7 4-6-6 4-7-3-6-8-2v-8l8-2 3-6-4-7 6-6 7 4 6-3z"
          fill="#C9B6FF"
        />
        <circle cx="31" cy="31" r="9" fill="#FBF9F4" />
      </g>
    </svg>
  );
}
