/**
 * Road geometry for Selected Work, in the 1440x120 viewBox of the reference.
 * Pure math, no DOM. Phase 5 drives the robot along it; Phase 4 only parks it at the start.
 */
export type Bezier = readonly [number, number, number, number, number, number, number, number];

export const ROAD_VIEWBOX = { width: 1440, height: 120 } as const;

export const ROAD_SEGMENTS: readonly [Bezier, Bezier] = [
  [-20, 75, 220, 15, 380, 115, 640, 70],
  [640, 70, 900, 25, 1100, 15, 1460, 60],
];

/** SVG path `d`, built from the same segments the robot follows. */
export const ROAD_PATH_D = `M${ROAD_SEGMENTS[0][0]} ${ROAD_SEGMENTS[0][1]} C${ROAD_SEGMENTS[0]
  .slice(2)
  .join(" ")} S${ROAD_SEGMENTS[1].slice(4).join(" ")}`;

const bez = (a: number, b: number, c: number, d: number, t: number) => {
  const u = 1 - t;
  return u * u * u * a + 3 * u * u * t * b + 3 * u * t * t * c + t * t * t * d;
};

const seg = (p: Bezier, t: number): [number, number] => [
  bez(p[0], p[2], p[4], p[6], t),
  bez(p[1], p[3], p[5], p[7], t),
];

/** Point on the whole road for u in 0..1. */
export function pointAt(u: number): [number, number] {
  return u < 0.5 ? seg(ROAD_SEGMENTS[0], u * 2) : seg(ROAD_SEGMENTS[1], (u - 0.5) * 2);
}

/**
 * Tilt in degrees at u, clamped to +/-22 like the reference.
 * `xScale` is renderedWidth / 1440: the road SVG stretches horizontally only, so the
 * on-screen slope is shallower than in viewBox space on wide screens.
 */
export function angleAt(u: number, xScale = 1): number {
  const a = pointAt(Math.max(0, u - 0.01));
  const b = pointAt(Math.min(1, u + 0.01));
  const deg = (Math.atan2(b[1] - a[1], (b[0] - a[0]) * xScale) * 180) / Math.PI;
  return Math.max(-22, Math.min(22, deg));
}

/** First point on the road that is fully on screen (robot is 60px wide, so >= 72px from the left in viewBox units). */
export const ROBOT_START_U = (() => {
  let lo = 0;
  let hi = 0.5;
  for (let i = 0; i < 30; i++) {
    const mid = (lo + hi) / 2;
    if (pointAt(mid)[0] < 72) lo = mid;
    else hi = mid;
  }
  return hi;
})();

/** Where the robot rests when it is parked at the finish (reduced motion). */
export const ROBOT_FINISH_U = 0.96;

export interface RobotPose {
  /** left, in percent of the road width */
  leftPct: number;
  /** top, in px from the road container's top edge */
  topPx: number;
  /** degrees */
  rotate: number;
}

/**
 * Robot pose for scroll progress p (0..1). Moves continuously along the road;
 * after p = 0.9 it drifts an extra 8% to the right so it leaves the screen past the flag.
 */
export function robotPose(p: number, widthPx: number): RobotPose {
  const clamped = Math.min(1, Math.max(0, p));
  const u = Math.min(1, ROBOT_START_U + clamped * (1 - ROBOT_START_U));
  const [x, y] = pointAt(u);
  const extra = clamped > 0.9 ? ((clamped - 0.9) / 0.1) * 8 : 0;
  return {
    leftPct: x / 14.4 + extra,
    topPx: y - 64,
    rotate: angleAt(u, widthPx > 0 ? widthPx / ROAD_VIEWBOX.width : 1),
  };
}
