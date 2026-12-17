"use client";

import { useEffect, useRef } from "react";
import { motion, useSpring, useTransform, type MotionValue } from "motion/react";
import { Robot } from "@/components/stickers/Robot";
import { robotPose } from "@/lib/road-path";

/**
 * Robot driven by scroll progress. Position and tilt are motion values, so scrolling
 * never re-renders React. Place it inside the `relative h-[120px]` road box.
 */
export function RoadRobot({ progress }: { progress: MotionValue<number> }) {
  const ref = useRef<HTMLDivElement>(null);
  const width = useRef(0);

  useEffect(() => {
    const parent = ref.current?.parentElement;
    if (!parent) return;
    const measure = () => {
      width.current = parent.clientWidth;
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(parent);
    return () => ro.disconnect();
  }, []);

  const smooth = useSpring(progress, { stiffness: 220, damping: 30, mass: 0.4 });
  const left = useTransform(smooth, (p) => `${robotPose(p, width.current).leftPct}%`);
  const top = useTransform(smooth, (p) => `${robotPose(p, width.current).topPx}px`);
  const rotate = useTransform(smooth, (p) => robotPose(p, width.current).rotate);

  return (
    <motion.div
      ref={ref}
      className="absolute -ml-[30px] h-16 w-[60px] will-change-transform"
      style={{ left, top, rotate, transformOrigin: "50% 100%" }}
    >
      <Robot variant="road" width={60} height={64} className="sticker animate-bob" />
    </motion.div>
  );
}
