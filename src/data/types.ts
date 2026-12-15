/** Pastel accent colors from the design spec. Maps to Tailwind tokens in globals.css. */
export type AccentColor =
  | "yellow"
  | "coral"
  | "green"
  | "mint"
  | "sky"
  | "pink"
  | "lilac"
  | "peach";

/** Accent colors plus the extra surface/text colors used by the reference design. */
export type ColorKey =
  | AccentColor
  | "note-yellow"
  | "note-green"
  | "note-lilac"
  | "violet";

export interface Photo {
  /** Public path such as "/images/hafsa.jpg". Empty string shows the dashed placeholder. */
  src: string;
  alt: string;
  caption: string;
}

// ---- profile ----
export interface HeroTag {
  label: string;
  color: AccentColor;
  rotate: number;
}

export interface Stat {
  value: string;
  label: string;
  color: AccentColor;
  rotate: number;
}

export interface HowIWorkStep {
  number: "01" | "02" | "03";
  title: string;
  body: string;
  background: ColorKey;
  tape: AccentColor;
  numberColor: ColorKey;
  rotate: number;
}

export type ServiceIcon = "agents" | "hitl" | "automation" | "fullstack" | "cloud";

export interface Service {
  id: string;
  title: string;
  body: string;
  color: ColorKey;
  icon: ServiceIcon;
  rotate: number;
}

export interface Profile {
  name: string;
  firstName: string;
  role: string;
  location: string;
  timezone: string;
  status: string;
  hero: {
    greeting: string;
    /** `highlight` is rendered with the wavy coral underline. */
    intro: { before: string; highlight: string; after: string };
    subcopy: string;
    tags: HeroTag[];
  };
  about: {
    heading: string;
    paragraphs: string[];
    chips: { label: string; color: AccentColor }[];
    nowLine: string;
    photo: Photo;
  };
  stats: Stat[];
  howIWork: {
    title: [string, string];
    note: string;
    steps: HowIWorkStep[];
  };
  services: Service[];
  /** Marquee list, in display order. */
  tools: string[];
  workspacePhoto: Photo;
  footer: {
    /** A constant, not `new Date()`: the site uses Cache Components. */
    copyrightYear: number;
    tagline: string;
  };
}

// ---- projects ----
export type ProjectVisualKind =
  | "support-agent"
  | "hitl-vault"
  | "ticket-dashboard"
  | "todo-chat"
  | "rag-book";

export interface Project {
  id: string;
  number: "01" | "02" | "03" | "04" | "05";
  /** Title shown on the card (reference copy). */
  title: string;
  /** Longer name from the spec; used by the chatbot. */
  fullTitle: string;
  category: string;
  badge: { label: string; color: AccentColor };
  /** Text in the fake browser address bar of the illustration. */
  browserUrl: string;
  summary: string;
  highlights: string[];
  nextUp?: string;
  stack: string[];
  visual: ProjectVisualKind;
  /** When set, replaces the illustrated visual with a real screenshot. */
  screenshot?: { src: string; alt: string };
  /** Empty string = TODO; the UI falls back to the GitHub profile. */
  githubUrl: string;
  /** Empty string = no live demo button. */
  demoUrl: string;
}

export interface SketchbookProject {
  id: string;
  title: string;
  category: string;
  color: AccentColor;
  rotate: number;
  description: string;
  /** Empty string hides the link. */
  liveUrl: string;
  githubUrl: string;
}

// ---- experience / education / skills ----
export interface Experience {
  id: string;
  period: string;
  role: string;
  company: string;
  description: string;
}

export type EducationKind = "track" | "degree" | "leadership";

export interface Education {
  id: string;
  kind: EducationKind;
  eyebrow: string;
  title: string;
  institution: string;
  status?: string;
  description?: string;
  tags?: { label: string; color: AccentColor }[];
  dark?: boolean;
}

export interface SkillGroup {
  id: string;
  label: string;
  color: AccentColor;
  /** Verbatim display text. */
  description: string;
}

// ---- contact: private values stay empty until Hafsa fills them in ----
export interface Contact {
  email: string;
  phone: string;
  linkedin: string;
  resumeUrl: string;
  github: string;
}

// ---- chatbot ----
export interface AssistantKnowledge {
  assistantName: string;
  suggestedQuestions: string[];
  rules: string[];
  unknownReply: string;
  extraFacts: { topic: string; fact: string }[];
}
