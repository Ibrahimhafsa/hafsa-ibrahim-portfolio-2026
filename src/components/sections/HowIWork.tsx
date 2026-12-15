import type { CSSProperties } from "react";
import { profile } from "@/data/profile";
import { bgClass, cn, textClass } from "@/lib/cn";
import { SectionHeading } from "@/components/ui/SectionHeading";

const { howIWork } = profile;

// Tape strip tilt per note (not in the data file; copied from the reference).
const tapeRotate = [-3, 4, -2] as const;

const stroke: CSSProperties = { WebkitTextStroke: "1.5px #141414" };

export function HowIWork() {
  return (
    <section
      aria-labelledby="how-heading"
      className="mx-auto max-w-[1320px] px-6 pb-10 pt-14"
    >
      <div className="mb-[30px] flex flex-wrap items-end justify-between gap-4">
        <SectionHeading
          id="how-heading"
          before={`${howIWork.title[0]} `}
          highlight={howIWork.title[1]}
          highlightColor="sky"
          rotate={-2}
          sizeClassName="text-[clamp(48px,6.5vw,80px)]"
        />
        <p className="m-0 font-hand text-[26px] font-bold" style={{ transform: "rotate(-2deg)" }}>
          {howIWork.note}
        </p>
      </div>

      <ol className="m-0 grid list-none grid-cols-[repeat(auto-fit,minmax(min(260px,100%),1fr))] items-start gap-7 p-0">
        {howIWork.steps.map((step, i) => (
          <li
            key={step.number}
            className={cn(
              "relative border-2 border-ink px-[22px] pb-[26px] pt-6 shadow-[4px_5px_0_#141414]",
              bgClass[step.background],
              i === 1 && "mt-6",
            )}
            style={{ transform: `rotate(${step.rotate}deg)` }}
          >
            <div
              aria-hidden="true"
              className={cn(
                "absolute left-1/2 -top-3 h-[22px] w-[70px] opacity-90",
                bgClass[step.tape],
              )}
              style={{ transform: `translateX(-50%) rotate(${tapeRotate[i]}deg)` }}
            />
            <p className={cn("m-0 font-display text-[46px]", textClass[step.numberColor])} style={stroke}>
              {step.number}
            </p>
            <h3 className="mb-2 mt-1.5 font-display text-[26px] font-normal uppercase">
              {step.title}
            </h3>
            <p className="m-0 text-sm leading-relaxed">{step.body}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
