import { contact } from "@/data/contact";

export interface ContactLink {
  label: string;
  value: string;
  href: string;
}

export interface ContactLinks {
  email?: ContactLink;
  phone?: ContactLink;
  linkedin?: ContactLink;
  resume?: ContactLink;
  github?: ContactLink;
}

/** Returns only the contact links whose value is non-empty. Empty ones are hidden by callers. */
export function getContactLinks(): ContactLinks {
  const links: ContactLinks = {};
  const email = contact.email.trim();
  const phone = contact.phone.trim();
  const linkedin = contact.linkedin.trim();
  const resumeUrl = contact.resumeUrl.trim();
  const github = contact.github.trim();

  if (email) links.email = { label: "Email", value: email, href: `mailto:${email}` };
  if (phone) {
    links.phone = {
      label: "Phone",
      value: phone,
      href: `tel:${phone.replace(/[^\d+]/g, "")}`,
    };
  }
  if (linkedin) links.linkedin = { label: "LinkedIn", value: linkedin, href: linkedin };
  if (resumeUrl) links.resume = { label: "Résumé", value: resumeUrl, href: resumeUrl };
  if (github) links.github = { label: "GitHub", value: github, href: github };
  return links;
}

/** Builds a mailto link for the contact form, or "" while no email is set. */
export function buildMailto(subject: string, body: string): string {
  const email = contact.email.trim();
  if (!email) return "";
  const params = new URLSearchParams({ subject, body });
  return `mailto:${email}?${params.toString().replace(/\+/g, "%20")}`;
}
