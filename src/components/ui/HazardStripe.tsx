import { cn } from "@/lib/cn";

interface HazardStripeProps {
  /** ink-on-yellow = black stripes on the yellow Work section; yellow-on-ink = on the dark Contact section. */
  variant?: "on-yellow" | "on-ink";
  /** Which edge gets the 3px ink line (only used by on-yellow). */
  edge?: "top" | "bottom" | "none";
  className?: string;
}

export function HazardStripe({
  variant = "on-yellow",
  edge = "none",
  className,
}: HazardStripeProps) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "h-3 md:h-4",
        variant === "on-yellow" ? "hazard" : "hazard-inverse",
        edge === "bottom" && "border-b-[3px] border-ink",
        edge === "top" && "border-t-[3px] border-ink",
        className,
      )}
    />
  );
}
