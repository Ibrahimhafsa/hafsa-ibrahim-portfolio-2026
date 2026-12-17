import { FinishFlag } from "@/components/stickers/FinishFlag";
import { Robot } from "@/components/stickers/Robot";
import {
  ROAD_PATH_D,
  ROAD_VIEWBOX,
  ROBOT_FINISH_U,
  ROBOT_START_U,
  angleAt,
  pointAt,
} from "@/lib/road-path";

/** The two-stroke road and the checkered flag. Must sit inside a `relative h-[120px]` box. */
export function RoadSvg() {
  return (
    <>
      <svg
        className="absolute inset-0 h-[120px] w-full overflow-visible"
        viewBox={`0 0 ${ROAD_VIEWBOX.width} ${ROAD_VIEWBOX.height}`}
        preserveAspectRatio="none"
      >
        <path d={ROAD_PATH_D} fill="none" stroke="#141414" strokeWidth="40" vectorEffect="non-scaling-stroke" />
        <path
          d={ROAD_PATH_D}
          fill="none"
          stroke="#FBF9F4"
          strokeWidth="3"
          strokeDasharray="20 16"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      <FinishFlag className="absolute -top-[30px] left-[calc(93%-6px)] hidden md:block" />
    </>
  );
}

function ParkedRobot({ u, className }: { u: number; className?: string }) {
  const [x, y] = pointAt(u);
  return (
    <div
      className={`absolute -ml-[30px] h-16 w-[60px] origin-[50%_100%] ${className ?? ""}`}
      style={{ left: `${x / 14.4}%`, top: `${y - 64}px`, transform: `rotate(${angleAt(u)}deg)` }}
    >
      <Robot variant="road" width={60} height={64} className="sticker animate-bob" />
    </div>
  );
}

/**
 * Static road for the carousel layout (mobile, short windows, reduced motion).
 * The robot waits at the start, or at the finish when the user prefers reduced motion.
 */
export function Road() {
  return (
    <div aria-hidden="true" className="relative h-[120px]">
      <RoadSvg />
      <ParkedRobot u={ROBOT_START_U} className="motion-reduce:hidden" />
      <ParkedRobot u={ROBOT_FINISH_U} className="hidden motion-reduce:block" />
    </div>
  );
}
