import type { StickerProps } from "./types";

/** Scalloped seal with a check mark (Harvard card sticker). */
export function Badge({ width = 62, height = 62, className, style }: StickerProps) {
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
          d="M31 3l7 6 9-1 3 9 8 5-4 8 4 8-8 5-3 9-9-1-7 6-7-6-9 1-3-9-8-5 4-8-4-8 8-5 3-9 9 1z"
          fill="#FFC72C"
        />
        <path d="M23 31l6 6 11-12" fill="none" />
      </g>
    </svg>
  );
}
