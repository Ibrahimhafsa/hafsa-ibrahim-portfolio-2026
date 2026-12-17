"use client";

import { Children, useEffect, useRef, useState, type ReactNode } from "react";
import { useMotionValueEvent, useScroll } from "motion/react";
import { cn } from "@/lib/cn";
import { cardPose, indexFromProgress, scrollTargetForIndex } from "@/lib/work-progress";
import { RoadRobot } from "./RoadRobot";

/** Height the stage content was designed for. The stage is scaled down to fit shorter windows. */
const DESIGN_HEIGHT = 900;
/** Below this scale the CSS switches to the carousel instead (see the `tall` variant). */
const MIN_SCALE = 0.72;
/** Extra page scroll, on top of one screen, spent flipping through the projects. */
const SCROLL_TRAVEL = "2300px";

interface WorkStageProps {
  /** One server-rendered ProjectCard per project. */
  children: ReactNode;
  titles: string[];
  /** "Selected work" heading (server-rendered). */
  heading: ReactNode;
  /** Road drawing and flag (server-rendered); the robot is added here. */
  road: ReactNode;
}

/**
 * Desktop layout: a tall track with a sticky stage. Scroll progress through the track is the single
 * source of truth for the active card and the robot position.
 */
export function WorkStage({ children, titles, heading, road }: WorkStageProps) {
  const cards = Children.toArray(children);
  const total = cards.length;
  const trackRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const [scale, setScale] = useState(1);

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (p) => {
    const next = indexFromProgress(p, total);
    setIndex((prev) => (prev === next ? prev : next));
  });

  // Fit to the window height, and pick up the real scroll position after load/resize.
  useEffect(() => {
    const sync = () => {
      setScale(Math.max(MIN_SCALE, Math.min(1, window.innerHeight / DESIGN_HEIGHT)));
      setIndex(indexFromProgress(scrollYProgress.get(), total));
    };
    const raf = requestAnimationFrame(sync);
    window.addEventListener("resize", sync);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", sync);
    };
  }, [scrollYProgress, total]);

  // Dots and arrows scroll the page; the scroll handler then moves cards and robot.
  const go = (i: number) => {
    const track = trackRef.current;
    const stage = stageRef.current;
    if (!track || !stage) return;
    const j = Math.max(0, Math.min(total - 1, i));
    const trackTop = track.getBoundingClientRect().top + window.scrollY;
    const range = track.offsetHeight - stage.offsetHeight;
    window.scrollTo({
      top: scrollTargetForIndex(j, total, trackTop, range),
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
    });
  };

  return (
    <div ref={trackRef} className="relative" style={{ height: `calc(100svh + ${SCROLL_TRAVEL})` }}>
      <div ref={stageRef} className="sticky top-0 h-svh overflow-hidden">
        <div
          className="absolute left-1/2 top-1/2"
          style={{
            width: `${100 / scale}%`,
            transform: `translate(-50%, -50%) scale(${scale})`,
          }}
        >
          <div className="mx-auto max-w-[1320px] px-6">{heading}</div>

          <div aria-hidden="true" className="relative mt-7 h-[120px]">
            {road}
            <RoadRobot progress={scrollYProgress} />
          </div>

          <div
            role="region"
            aria-roledescription="carousel"
            aria-label="Selected projects"
            className="relative mx-auto mt-2 h-[545px] max-w-[1400px]"
            style={{ perspective: "1800px" }}
          >
            {cards.map((card, i) => {
              const pose = cardPose(i, index);
              return (
                <div
                  key={i}
                  role="group"
                  aria-roledescription="slide"
                  aria-label={`${i + 1} of ${total}: ${titles[i]}`}
                  aria-hidden={pose.interactive ? undefined : true}
                  inert={!pose.interactive}
                  className="absolute inset-x-0 top-0 mx-auto w-[920px] max-w-[88%] will-change-transform [&>article]:min-h-[520px]"
                  style={{
                    transform: pose.transform,
                    opacity: pose.opacity,
                    zIndex: pose.zIndex,
                    filter: pose.filter,
                    pointerEvents: pose.interactive ? "auto" : "none",
                    transition:
                      "transform .8s cubic-bezier(.2,.8,.2,1), opacity .6s ease, filter .6s ease",
                  }}
                >
                  {card}
                </div>
              );
            })}
          </div>

          <p className="sr-only" aria-live="polite">
            {`Project ${index + 1} of ${total}: ${titles[index]}`}
          </p>

          <div className="mt-5 flex items-center justify-center gap-3.5">
            <button
              type="button"
              aria-label="Previous project"
              disabled={index === 0}
              onClick={() => go(index - 1)}
              className="size-11 cursor-pointer rounded-full border-2 border-ink bg-paper text-lg font-bold text-ink disabled:cursor-default disabled:opacity-40"
            >
              ←
            </button>
            <div className="flex items-center gap-1">
              {titles.map((title, i) => (
                <button
                  key={title}
                  type="button"
                  aria-label={`Go to project ${i + 1}, ${title}`}
                  aria-current={i === index ? "true" : undefined}
                  onClick={() => go(i)}
                  className="flex h-11 w-7 cursor-pointer items-center justify-center border-0 bg-transparent p-0"
                >
                  <span
                    className={cn(
                      "box-border h-2.5 rounded-md border-2 border-ink transition-[width] duration-300",
                      i === index ? "w-[26px] bg-ink" : "w-2.5 bg-transparent",
                    )}
                  />
                </button>
              ))}
            </div>
            <button
              type="button"
              aria-label="Next project"
              disabled={index === total - 1}
              onClick={() => go(index + 1)}
              className="size-11 cursor-pointer rounded-full border-2 border-ink bg-ink text-lg font-bold text-yellow disabled:cursor-default disabled:opacity-40"
            >
              →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
