import { profile } from "@/data/profile";
import { getContactLinks } from "@/lib/contact-links";
import { HazardStripe } from "@/components/ui/HazardStripe";
import { Polaroid } from "@/components/ui/Polaroid";
import { AICoin } from "@/components/stickers/AICoin";
import { CopyButton } from "@/components/contact/CopyButton";
import { ContactForm } from "@/components/contact/ContactForm";

const handLink =
  "inline-flex min-h-11 items-center font-hand text-[22px] font-bold text-ink";

export function Contact() {
  const links = getContactLinks();

  return (
    <section id="contact" aria-labelledby="contact-heading" className="relative bg-ink text-paper">
      <HazardStripe variant="on-ink" />
      <div className="mx-auto max-w-[1320px] px-6 pt-14 text-center md:pt-[72px]">
        <h2
          id="contact-heading"
          className="m-0 font-display text-[clamp(64px,10vw,128px)] font-normal uppercase leading-[.92] text-paper [text-shadow:5px_5px_0_#2FB36B]"
        >
          Let’s build
          <br />
          something.
        </h2>
        <p className="mx-0 mb-0 mt-4 font-hand text-[28px] font-bold text-yellow">
          chalo, kuch smart banate hain
        </p>
      </div>

      <div className="mx-auto mt-12 flex max-w-[1320px] flex-wrap items-start justify-center gap-8 px-6">
        <Polaroid
          photo={profile.workspacePhoto}
          placeholder="Your workspace photo here"
          tape="yellow"
          rotate={-5}
          className="w-[240px] text-ink"
          photoHeight="h-[220px]"
        />

        <div
          className="relative box-border max-w-[440px] flex-[1_1_340px] rounded-md bg-paper bg-[linear-gradient(#ECE5D6_1px,transparent_1px)] bg-[length:100%_28px] p-7 text-ink"
        >
          <AICoin
            width={58}
            height={58}
            className="sticker animate-wiggle absolute -right-[18px] -top-[22px]"
          />
          <p className="mb-2 mt-0 font-hand text-[26px] font-bold text-ink-blue">
            to: you, the person hiring
          </p>
          <p className="mb-[18px] mt-0 text-[15px] leading-relaxed">
            Got an AI Engineer, Forward Deployed or automation role, or a problem an agent could
            solve?{links.email ? " Email is the quickest way to reach me." : ""}
          </p>

          {links.email && (
            <div className="mb-2.5 flex flex-wrap items-center gap-2">
              <a
                href={links.email.href}
                className="break-all text-xl font-extrabold text-ink"
              >
                {links.email.value}
              </a>
              <CopyButton value={links.email.value} label="email address" />
            </div>
          )}
          {links.phone && (
            <p className="mb-[18px] mt-0 text-sm font-semibold">
              <a href={links.phone.href} className="inline-flex min-h-11 items-center text-ink">
                {links.phone.value}
              </a>
            </p>
          )}

          <div className="mt-2 flex flex-wrap items-center gap-x-[18px] gap-y-1">
            {links.resume && (
              <a
                href={links.resume.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center rounded-md border-2 border-ink bg-coral px-3.5 py-2 text-xs font-extrabold uppercase text-ink no-underline hover:text-ink"
              >
                Résumé
              </a>
            )}
            {links.linkedin && (
              <a
                href={links.linkedin.href}
                target="_blank"
                rel="noopener noreferrer"
                className={handLink}
              >
                LinkedIn ↗
              </a>
            )}
            {links.github && (
              <a
                href={links.github.href}
                target="_blank"
                rel="noopener noreferrer"
                className={handLink}
              >
                GitHub ↗
              </a>
            )}
          </div>
        </div>

        {links.email && <ContactForm />}
      </div>
    </section>
  );
}
