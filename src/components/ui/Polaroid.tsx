import Image from "next/image";
import type { AccentColor, Photo } from "@/data/types";
import { bgClass, cn } from "@/lib/cn";

interface PolaroidProps {
  photo: Photo;
  /** Text inside the dashed placeholder while photo.src is empty. */
  placeholder: string;
  tape?: AccentColor;
  /** Frame rotation in degrees. */
  rotate?: number;
  className?: string;
  /** Tailwind height class for the photo area. */
  photoHeight?: string;
}

export function Polaroid({
  photo,
  placeholder,
  tape = "sky",
  rotate = -4,
  className,
  photoHeight = "h-[220px] md:h-[280px]",
}: PolaroidProps) {
  return (
    <figure
      className={cn(
        "relative m-0 box-border bg-white px-3 pb-11 pt-3 shadow-polaroid",
        className,
      )}
      style={{ transform: `rotate(${rotate}deg)` }}
    >
      <div
        aria-hidden="true"
        className={cn(
          "absolute left-1/2 -top-3.5 h-[26px] w-[92px] -translate-x-1/2 rotate-3 opacity-85",
          bgClass[tape],
        )}
      />
      {photo.src ? (
        <div className={cn("relative w-full overflow-hidden", photoHeight)}>
          <Image
            src={photo.src}
            alt={photo.alt}
            fill
            sizes="(min-width: 768px) 260px, 220px"
            className="object-cover"
          />
        </div>
      ) : (
        <div
          role="img"
          aria-label={placeholder}
          className={cn(
            "flex flex-col items-center justify-center gap-2.5 border-2 border-dashed border-photo-border bg-photo-bg p-2.5 text-center text-sm font-semibold text-photo-text",
            photoHeight,
          )}
        >
          <svg width="40" height="34" viewBox="0 0 40 34" aria-hidden="true" focusable="false">
            <g fill="none" stroke="#5C564B" strokeWidth="2.5" strokeLinejoin="round">
              <path d="M4 9h8l3-5h10l3 5h8v21H4z" />
              <circle cx="20" cy="19" r="7" />
            </g>
          </svg>
          {placeholder}
        </div>
      )}
      <figcaption className="absolute inset-x-0 bottom-2 text-center font-hand text-[19px] font-bold md:text-[22px]">
        {photo.caption}
      </figcaption>
    </figure>
  );
}
