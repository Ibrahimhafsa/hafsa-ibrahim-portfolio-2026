/** Pure helpers for the scroll-linked Selected Work stage. */

/** Active project for scroll progress p (0..1): floor(p * n), clamped. */
export function indexFromProgress(p: number, n: number): number {
  return Math.min(n - 1, Math.max(0, Math.floor(p * n)));
}

/** Page scroll position that puts the middle of project `i`'s range on screen. */
export function scrollTargetForIndex(
  i: number,
  n: number,
  trackTop: number,
  scrollRange: number,
): number {
  return trackTop + ((i + 0.5) / n) * scrollRange;
}

export interface CardPose {
  transform: string;
  opacity: number;
  zIndex: number;
  filter: string;
  interactive: boolean;
}

/** Book-page pose of card `i` when card `active` is in front. */
export function cardPose(i: number, active: number): CardPose {
  const d = i - active;
  const ad = Math.abs(d);
  const clamped = Math.max(-2, Math.min(2, d));
  return {
    transform: `translateX(${clamped * 60}%) rotateY(${-clamped * 38}deg) scale(${d === 0 ? 1 : 0.84})`,
    opacity: ad > 1 ? 0 : d === 0 ? 1 : 0.65,
    zIndex: 10 - ad,
    filter: `saturate(${d === 0 ? 1 : 0.3})`,
    interactive: d === 0,
  };
}
