import type { CSSProperties } from "react";
import { profile } from "@/data/profile";
import { Robot } from "@/components/stickers/Robot";

/**
 * Bottom padding is deliberately generous: it keeps the bottom-right corner
 * clear for the floating chat button (Phase 7).
 */
export function Footer() {
  return (
    <footer className="bg-ink pt-16 text-paper">
      <div className="mx-auto flex max-w-[1320px] flex-wrap items-center justify-between gap-3 border-t border-footer-line px-6 pb-28 pt-5 text-[13px]">
        <span>
          © {profile.footer.copyrightYear} {profile.name}
        </span>
        <span className="font-hand text-[22px] font-bold">{profile.footer.tagline}</span>
        <Robot
          variant="footer"
          width={46}
          height={50}
          className="sticker animate-float"
          style={{ "--r": "0deg" } as CSSProperties}
        />
      </div>
    </footer>
  );
}
