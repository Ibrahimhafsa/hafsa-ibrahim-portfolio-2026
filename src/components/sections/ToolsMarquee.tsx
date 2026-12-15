import { profile } from "@/data/profile";
import { bgClass } from "@/lib/cn";
import type { AccentColor } from "@/data/types";

const colors: AccentColor[] = ["yellow", "mint", "sky", "pink", "lilac", "peach"];

export function ToolsMarquee() {
  // The list is rendered twice; the second copy is hidden from assistive tech.
  const copies = [0, 1];
  return (
    <section aria-label="Tools I build with" className="pb-16 pt-6 text-center">
      <p className="mb-4 mt-0 font-hand text-[26px] font-bold" style={{ transform: "rotate(-2deg)" }}>
        tools I build with ↓
      </p>
      <div className="mx-auto max-w-[1100px] overflow-hidden px-1 py-1">
        <ul className="animate-marquee m-0 flex w-max list-none p-0">
          {copies.map((copy) =>
            profile.tools.map((name, i) => (
              <li
                key={`${copy}-${name}`}
                aria-hidden={copy === 1 ? true : undefined}
                className={`mr-3.5 whitespace-nowrap border-2 border-ink px-3.5 py-2 text-[13px] font-extrabold uppercase tracking-[0.5px] shadow-hard-sm ${bgClass[colors[i % colors.length]]}`}
              >
                {name}
              </li>
            )),
          )}
        </ul>
      </div>
    </section>
  );
}
