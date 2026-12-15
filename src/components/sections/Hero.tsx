import type { CSSProperties } from "react";
import { profile } from "@/data/profile";
import { getContactLinks } from "@/lib/contact-links";
import { cn } from "@/lib/cn";
import { Button } from "@/components/ui/Button";
import { StickerTag } from "@/components/ui/StickerTag";
import { AICoin } from "@/components/stickers/AICoin";
import { Bolt } from "@/components/stickers/Bolt";
import { ChatBubble } from "@/components/stickers/ChatBubble";
import { Gear } from "@/components/stickers/Gear";
import { Laptop } from "@/components/stickers/Laptop";
import { Plug } from "@/components/stickers/Plug";
import { Robot } from "@/components/stickers/Robot";
import { Star } from "@/components/stickers/Star";

const { hero, role, status, location, timezone } = profile;

// Desktop tag positions around the name (md and up), same order as hero.tags.
const tagPlacement = [
  "left-[-64px] top-[-6px]",
  "right-[-40px] top-[-18px]",
  "bottom-[34px] left-[-96px]",
  "bottom-[26px] right-[-104px]",
] as const;

/** Rotation lives in --r so it survives when animations are turned off. */
function rot(deg: number, extra?: CSSProperties): CSSProperties {
  return { "--r": `${deg}deg`, transform: "rotate(var(--r))", ...extra } as CSSProperties;
}

export function Hero() {
  const resume = getContactLinks().resume;
  const [tagA, tagB, tagC, tagD] = hero.tags;
  const show = "hidden xl:block"; // stickers: hidden below xl so they never touch the copy

  return (
    <section
      id="home"
      className="relative mx-auto box-border flex min-h-[620px] max-w-[1320px] flex-col items-center px-[18px] pb-[72px] pt-10 text-center md:px-6 md:pt-14"
    >
      {/* floating stickers, positioned against this container (not the viewport) */}
      <Bolt className={cn("sticker animate-wiggle absolute left-[4%] top-[30px]", show)} />
      <Star className={cn("sticker animate-float absolute left-[31%] top-[22px]", show)} style={rot(0)} />
      <div className={cn("absolute right-[5%] top-10 flex-col items-center gap-0.5", "hidden xl:flex")}>
        <Plug className="sticker animate-float" style={rot(12, { animationDelay: ".6s" })} />
        <span className="font-hand text-xl font-bold" style={{ transform: "rotate(8deg)" }}>
          plug in MCP
        </span>
      </div>
      <Laptop className={cn("sticker animate-float absolute left-[2%] top-[300px]", show)} style={rot(-8)} />
      <Gear className={cn("sticker animate-float absolute left-[10%] top-[480px]", show)} style={rot(10, { animationDelay: ".8s" })} />
      <AICoin className={cn("sticker animate-wiggle absolute right-[3%] top-[260px]", show)} />
      <Robot className={cn("sticker animate-float absolute right-[10%] top-[430px]", show)} style={rot(6, { animationDelay: ".4s" })} />
      <div className="absolute right-[1%] top-[540px] hidden flex-col items-center gap-0.5 xl:flex">
        <ChatBubble className="sticker animate-float" style={rot(-6, { animationDelay: "1.2s" })} />
        <span className="font-hand text-xl font-bold" style={{ transform: "rotate(-6deg)" }}>
          ship it
        </span>
      </div>

      <div
        className="mb-1 flex items-center gap-2 md:mt-0"
        style={{ transform: "rotate(-3deg)" }}
      >
        <span className="font-hand text-[28px] font-bold md:text-4xl">{hero.greeting}</span>
        <svg width="48" height="28" viewBox="0 0 48 28" aria-hidden="true" focusable="false" className="mt-2">
          <path
            d="M3 6 C16 2 30 6 38 20 M30 19 l8 2 2 -8"
            fill="none"
            stroke="#141414"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      {/* mobile: two tags above the name */}
      <div className="mb-1.5 mt-2.5 flex justify-center gap-2 md:hidden">
        <StickerTag label={tagA.label} color={tagA.color} rotate={-6} size="sm" />
        <StickerTag label={tagB.label} color={tagB.color} rotate={5} size="sm" />
      </div>

      <div className="relative inline-block px-5 py-2">
        {[tagA, tagB, tagC, tagD].map((tag, i) => (
          <span key={tag.label} className={cn("absolute z-10 hidden md:block", tagPlacement[i])}>
            <StickerTag label={tag.label} color={tag.color} rotate={tag.rotate} />
          </span>
        ))}
        <h1 className="heading-shadow-yellow m-0 font-display text-[104px] font-normal uppercase leading-[0.92] tracking-[2px] text-ink md:text-[clamp(84px,14vw,188px)]">
          {profile.firstName}
        </h1>
        <span className="absolute -bottom-3.5 right-[16%] z-10 hidden md:block">
          <StickerTag label={role} color="pink" rotate={-4} variant="badge" />
        </span>
      </div>

      {/* mobile: tag row below the name */}
      <div className="mt-2 flex flex-wrap justify-center gap-2 md:hidden">
        <StickerTag label={tagC.label} color={tagC.color} rotate={-4} size="sm" />
        <StickerTag label={role} color="pink" rotate={3} variant="badge" size="sm" />
        <StickerTag label={tagD.label} color={tagD.color} rotate={-3} size="sm" />
      </div>

      <p className="mt-[22px] max-w-[640px] text-[17px] font-medium leading-normal md:mt-[34px] md:text-[21px]">
        {hero.intro.before}
        <span className="underline decoration-coral decoration-wavy underline-offset-[6px]">
          {hero.intro.highlight}
        </span>
        {hero.intro.after}
      </p>
      <p className="mt-2.5 max-w-[580px] text-base leading-relaxed text-muted">{hero.subcopy}</p>

      <div className="mt-7 flex flex-wrap items-center justify-center gap-x-4 gap-y-3">
        <Button href="#work" variant="coral" className="py-3.5">
          See my work
        </Button>
        {resume && (
          <Button href={resume.href} variant="white" className="py-3.5">
            Résumé ↓
          </Button>
        )}
        <a
          href="#contact"
          className="inline-flex min-h-11 items-center font-hand text-[26px] font-bold text-ink no-underline hover:text-link-hover"
        >
          or just <span className="mx-1 underline">say salam</span> →
        </a>
      </div>

      <p className="mt-[22px] inline-flex max-w-full items-center gap-2 rounded-full border-[1.5px] border-dashed border-ink px-4 py-2 text-[10px] font-bold uppercase tracking-wider md:text-xs md:tracking-[1.5px]">
        <span aria-hidden="true" className="animate-blink size-2 shrink-0 rounded-full bg-green" />
        <span>
          {status}
          <span className="hidden md:inline">
            {" · "}
            {location} · {timezone}
          </span>
        </span>
      </p>

      {/* mobile robot */}
      <Robot
        width={54}
        height={58}
        className="sticker animate-float absolute -bottom-3.5 right-3.5 xl:hidden"
        style={rot(6)}
      />
    </section>
  );
}
