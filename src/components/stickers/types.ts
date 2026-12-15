import type { CSSProperties } from "react";

/** Shared props for the decorative sticker SVGs. All of them are aria-hidden. */
export interface StickerProps {
  className?: string;
  style?: CSSProperties;
  width?: number;
  height?: number;
}
