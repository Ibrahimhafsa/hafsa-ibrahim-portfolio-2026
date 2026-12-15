import type { StickerProps } from "./types";

export function FinishFlag({ width = 44, height = 64, className, style }: StickerProps) {
  const cells: { x: number; y: number }[] = [
    { x: 6, y: 4 },
    { x: 23, y: 4 },
    { x: 14.5, y: 9.5 },
    { x: 31.5, y: 9.5 },
    { x: 6, y: 15 },
    { x: 23, y: 15 },
    { x: 14.5, y: 20.5 },
    { x: 31.5, y: 20.5 },
  ];
  return (
    <svg
      className={className}
      style={style}
      width={width}
      height={height}
      viewBox="0 0 44 64"
      aria-hidden="true"
      focusable="false"
    >
      <g stroke="#141414" strokeWidth="2.5">
        <line x1="6" y1="4" x2="6" y2="62" />
        <rect x="6" y="4" width="34" height="22" fill="#fff" />
        {cells.map((c) => (
          <rect key={`${c.x}-${c.y}`} x={c.x} y={c.y} width="8.5" height="5.5" fill="#141414" />
        ))}
      </g>
    </svg>
  );
}
