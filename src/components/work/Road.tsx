import { FinishFlag } from "@/components/stickers/FinishFlag";
import { Robot } from "@/components/stickers/Robot";
import { ROAD_PATH_D, ROAD_VIEWBOX, angleAt, pointAt } from "@/lib/road-path";

interface RoadProps {
  /** Robot position along the road, 0..1. Static in Phase 4. */
  robotU?: number;
}

/** The two-stroke road, the checkered flag and a parked robot. Decorative only. */
export function Road({ robotU = 0.02 }: RoadProps) {
  const [x, y] = pointAt(robotU);
  return (
    <div aria-hidden="true" className="relative h-[120px]">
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
      <div
        className="absolute -ml-[30px] h-16 w-[60px] origin-[50%_100%]"
        style={{
          left: `${x / 14.4}%`,
          top: `${y - 64}px`,
          transform: `rotate(${angleAt(robotU)}deg)`,
        }}
      >
        <Robot variant="road" width={60} height={64} className="sticker animate-bob" />
      </div>
    </div>
  );
}
