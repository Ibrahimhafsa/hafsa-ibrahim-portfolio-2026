import type { StickerProps } from "./types";

interface RobotProps extends StickerProps {
  /**
   * hero: with arms (hero section, chat button, mobile)
   * road: with wheels (Selected Work road)
   * footer: no arms, simple body (footer)
   */
  variant?: "hero" | "road" | "footer";
}

export function Robot({
  variant = "hero",
  width = 96,
  height = 102,
  className,
  style,
}: RobotProps) {
  return (
    <svg
      className={className}
      style={style}
      width={width}
      height={height}
      viewBox="0 0 90 96"
      aria-hidden="true"
      focusable="false"
    >
      <g
        stroke="#141414"
        strokeWidth="3"
        strokeLinejoin="round"
        strokeLinecap="round"
      >
        <line x1="45" y1="8" x2="45" y2="18" />
        <circle cx="45" cy="7" r="5" fill="#FF6B4A" />
        <rect x="14" y="18" width="62" height="46" rx="12" fill="#C9B6FF" />
        <circle cx="33" cy="40" r="7" fill="#fff" />
        <circle cx="57" cy="40" r="7" fill="#fff" />
        {variant === "footer" ? null : (
          <>
            <circle cx={variant === "road" ? 36 : 34} cy="41" r="3" fill="#141414" />
            <circle cx={variant === "road" ? 60 : 58} cy="41" r="3" fill="#141414" />
          </>
        )}
        {variant === "hero" && (
          <>
            <path d="M36 54 q9 6 18 0" fill="none" />
            <rect x="5" y="32" width="9" height="16" rx="3" fill="#FFC72C" />
            <rect x="76" y="32" width="9" height="16" rx="3" fill="#FFC72C" />
            <rect x="26" y="66" width="38" height="24" rx="6" fill="#8EE3A8" />
            <circle cx="45" cy="78" r="5" fill="#FFC72C" />
          </>
        )}
        {variant === "road" && (
          <>
            <rect x="22" y="66" width="46" height="18" rx="6" fill="#8EE3A8" />
            <circle cx="32" cy="88" r="7" fill="#FFC72C" />
            <circle cx="58" cy="88" r="7" fill="#FFC72C" />
          </>
        )}
        {variant === "footer" && (
          <rect x="26" y="66" width="38" height="24" rx="6" fill="#8EE3A8" />
        )}
      </g>
    </svg>
  );
}
