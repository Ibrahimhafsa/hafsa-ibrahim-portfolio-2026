import type { ReactNode } from "react";
import type { ServiceIcon } from "@/data/types";

interface ServiceIconsProps {
  icon: ServiceIcon;
  className?: string;
}

const paths: Record<ServiceIcon, ReactNode> = {
  agents: (
    <>
      <rect x="5" y="9" width="24" height="18" rx="5" />
      <path d="M17 3v6" />
      <circle cx="12.5" cy="17.5" r="2" />
      <circle cx="21.5" cy="17.5" r="2" />
    </>
  ),
  hitl: (
    <>
      <circle cx="17" cy="10" r="5" />
      <path d="M7 30c0-6 4-10 10-10s10 4 10 10" />
      <path d="M23 6l3 3 5-5" />
    </>
  ),
  automation: (
    <>
      <circle cx="7" cy="8" r="4" />
      <circle cx="27" cy="17" r="4" />
      <circle cx="7" cy="26" r="4" />
      <path d="M11 8h6l6 9M11 26h6l6-9" />
    </>
  ),
  fullstack: (
    <>
      <rect x="3" y="5" width="28" height="22" rx="3" />
      <path d="M3 11h28M12 17l-3 3 3 3M22 17l3 3-3 3" />
    </>
  ),
  cloud: (
    <>
      <path d="M17 4l13 7-13 7-13-7z" />
      <path d="M4 17l13 7 13-7M4 23l13 7 13-7" />
    </>
  ),
};

/** Small line icons for the "What I do" cards. */
export function ServiceIcons({ icon, className }: ServiceIconsProps) {
  return (
    <svg
      className={className}
      width="34"
      height="34"
      viewBox="0 0 34 34"
      aria-hidden="true"
      focusable="false"
    >
      <g
        fill="none"
        stroke="#141414"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {paths[icon]}
      </g>
    </svg>
  );
}
