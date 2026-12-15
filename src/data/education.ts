import type { Education } from "./types";

export const education: Education[] = [
  {
    id: "giaic-panaversity",
    kind: "track",
    eyebrow: "GIAIC / PANAVERSITY",
    title: "Generative AI & Cloud Applied Engineering Track",
    institution: "Governor House Karachi",
    status: "ONGOING",
    tags: [
      { label: "Agentic AI", color: "yellow" },
      { label: "MCP", color: "lilac" },
      { label: "Skills & connectors", color: "sky" },
      { label: "Cloud-native AI", color: "mint" },
    ],
  },
  {
    id: "bsc-karachi",
    kind: "degree",
    eyebrow: "DEGREE · 2026",
    title: "Bachelor of Science (B.Sc.)",
    institution: "University of Karachi",
    description:
      "Chemistry · Zoology · Botany: life sciences and chemical principles, with an analytical, research-minded approach.",
  },
  {
    id: "harvard-aspire",
    kind: "leadership",
    eyebrow: "LEADERSHIP · COMPLETED 2026",
    title: "Harvard Aspire Leaders Program",
    institution: "Cohort 4",
    description:
      "Leadership, communication, critical thinking, collaboration and responsible leadership for social impact, applied through reflective learning.",
    dark: true,
  },
];
