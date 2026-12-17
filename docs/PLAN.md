# PLAN – Hafsa Ibrahim portfolio (approved architecture + decisions)

Section 9 (Decisions) overrides anything above it. Phase 2 is the foundation; later phases follow section 6.

No code is written in this phase. Everything below is for approval before Phase 2.

## Context
Greenfield Next.js 16.5.1 / React 19.3 / Tailwind 4.3.3 scaffold. `src/app` has only the boilerplate (`globals.css`, `layout.tsx`, `page.tsx`). Nothing else exists. Spec: `CLAUDE.md`, `docs/DESIGN_SPEC.md`, `design/reference-*.html`.

Project-specific facts that shape the plan (checked in the repo and in `node_modules/next/dist/docs`):
- `next.config.ts` has `cacheComponents: true` + `partialPrefetching: true`. Consequences: no `export const dynamic` / `runtime` in route files; any `Date`/`Math.random`/`headers()` in a Server Component forces Suspense/`use cache`. So the © year is a constant in data, not `new Date()`.
- Tailwind is wired through the `@tailwindcss/turbopack` loader (not PostCSS). It works as-is, so I will not touch it. Tailwind v4 means CSS-first config: tokens go in `globals.css` under `@theme`, no `tailwind.config.js`.
- `.gitignore` has `.env*`, which would also ignore `.env.example`. I'll add `!.env.example`.
- `layout.tsx` uses the `LayoutProps<"/">` global helper (Next 16). Keep that pattern.

---

## 1. Understanding of the design
- **Theme:** a "sticker / notebook" look. Cream lined-paper page (`#FBF9F4`, 32px lines), ink `#141414` for text, 2px borders and hard offset shadows, pastel sticker colors, slightly rotated tags, taped polaroids, hazard stripes. Anton for big uppercase headings, Caveat for handwritten notes, Inter for body.
- **Page flow:** Navbar → Hero (giant "HAFSA" ringed by floating stickers) → About (polaroid, notebook card, stat stickers) → How I Work (3 sticky notes) → Tools marquee → **Selected Work** (yellow) → What I Do → Experience → Learning & Leadership → Skills → dark Contact + footer.
- **Selected Work:** a tall section with a `sticky; top:0` stage. Scroll progress 0→1 picks the active project (`floor(p*5)`) and flips the card "pages" (neighbours tilt, shrink and desaturate). A small robot drives along a curvy SVG road, tilting with the slope. After the 5th project it passes the checkered flag and exits right. Scrolling up reverses it. Dots and ←/→ also switch projects. No extra labels in the header. On mobile it is a simple one-card carousel.
- **Chatbot ("Hafsa's assistant"):** a floating robot button opens a sticker-styled panel with suggested-question chips. `POST /api/chat` streams an OpenAI reply. The system prompt is built only from `src/data/*`, so it answers only about Hafsa, never invents facts, never reveals or makes up an email/phone, and has length, history and per-IP rate limits and a friendly "not configured" state.
- **Content rules:** all copy comes from data files, with exact text from the desktop reference. Contact fields are empty strings; anything empty is hidden, never shown as `[your-email@here]`.

---

## 2. Folder and file structure

```
src/
  app/
    layout.tsx            # next/font (Anton, Caveat, Inter), metadata, lined-paper body, mounts <ChatWidget/>
    page.tsx              # composes all sections in spec order
    globals.css           # @import tailwindcss, @theme tokens, @utility helpers, @keyframes, reduced-motion
    api/chat/route.ts     # POST: validate, rate-limit, build prompt, stream OpenAI (Phase 7)
  components/
    layout/
      Navbar.tsx          # HI logo, pill nav, "Let's talk"; scrollspy active state; mobile hamburger menu (client)
      Footer.tsx          # © line, Caveat tagline, robot sticker
    sections/
      Hero.tsx            # Hey I'm / HAFSA / tags / subcopy / CTAs / status pill / stickers
      About.tsx           # polaroid + notebook card + 3 stat stickers
      HowIWork.tsx        # 3 taped sticky notes
      ToolsMarquee.tsx    # duplicated list, 34s linear loop
      SelectedWork.tsx    # server: yellow section, hazard stripes, builds slides, passes them to the client stage
      WhatIDo.tsx         # 5 colored service cards
      Experience.tsx      # timeline rows
      Education.tsx       # "Learning & leadership" (3 cards)
      Skills.tsx          # 6 colored "Tools I reach for" cards
      Contact.tsx         # dark section: headline, workspace polaroid, note card, form, footer slot
    stickers/             # inline SVG, all aria-hidden, shared `.sticker` filter
      Laptop.tsx  Robot.tsx  AICoin.tsx  Gear.tsx  Plug.tsx  ChatBubble.tsx  Bolt.tsx  Star.tsx  FinishFlag.tsx
      ServiceIcons.tsx    # 5 small line icons for What I Do
    ui/
      StickerTag.tsx      # rotated pastel Caveat tag (hero tags, "AI ENGINEER" badge)
      Chip.tsx            # small bordered pill/rect (about chips, stack, education tags)
      Polaroid.tsx        # taped photo frame; shows dashed placeholder when no src
      HazardStripe.tsx    # 16px 45deg stripes, two color variants
      Button.tsx          # coral/white/yellow hard-shadow button, renders <a> or <button>
      SectionHeading.tsx  # Anton heading with the rotated highlighted word
    work/
      ProjectCard.tsx     # one "page": visual + text; server component, no state
      ProjectVisual.tsx   # switches on project.visual, or shows a screenshot via next/image if given
      visuals/            # SupportAgentVisual, HitlVaultVisual, TicketDashboardVisual, TodoChatVisual, RagBookVisual
      SketchbookCard.tsx  # mini card for the 5 smaller builds
      WorkStage.tsx       # client: desktop pinned stage, scroll progress, active index, dots/arrows
      WorkCarousel.tsx    # client: mobile / reduced-motion layout, one card, swipe + arrows
      RoadRobot.tsx       # client: robot driven by a motion value along the road
      Road.tsx            # the two-stroke SVG road + FinishFlag
    chat/
      ChatWidget.tsx      # client: floating button, panel, suggested chips, stream reader, states
      ChatMessage.tsx     # one bubble (user / assistant)
  data/
    types.ts              # all shared types (section 3)
    profile.ts            # name, role, hero copy, about, stats, how-I-work, services, tools, photos, footer
    projects.ts           # 5 featured projects + 5 sketchbook builds
    experience.ts  skills.ts  education.ts  contact.ts
    assistant-knowledge.ts# bot persona, rules, suggested questions, extra Q&A facts
  lib/
    cn.ts                 # tiny class joiner (no dependency)
    road-path.ts          # pure bezier math for the road/robot (section 5)
    work-progress.ts      # pure helpers: progress<->index, card pose per offset
    contact-links.ts      # returns only non-empty contact links
    assistant-prompt.ts   # builds the system prompt from src/data/*
    rate-limit.ts         # in-memory per-IP limiter for the route
    use-scroll-spy.ts     # IntersectionObserver hook for the navbar
public/images/            # Hafsa adds hafsa.jpg, workspace.jpg, project screenshots
.env.example              # OPENAI_API_KEY=  OPENAI_MODEL=   (empty)
```

Rules: components stay Server Components unless they need state, scroll or the DOM (marked "client").

---

## 3. Data model (`src/data/types.ts`)

```ts
export type AccentColor =
  | "yellow" | "coral" | "green" | "mint" | "sky" | "pink" | "lilac" | "peach";

export interface Photo { src: string; alt: string; caption: string } // src "" => dashed placeholder

// ---- profile ----
export interface HeroTag { label: string; color: AccentColor; rotate: number; placement: string }
export interface Stat { value: string; label: string; color: AccentColor; rotate: number }
export interface HowIWorkStep { number: "01" | "02" | "03"; title: string; body: string }
export interface Service { id: string; title: string; body: string; color: AccentColor | "cream"; icon: ServiceIcon }
export type ServiceIcon = "agents" | "hitl" | "automation" | "fullstack" | "cloud";

export interface Profile {
  name: string;                      // "Hafsa Ibrahim"
  firstName: string;                 // "Hafsa"
  role: string;                      // "AI Engineer"
  location: string;                  // "Karachi, Pakistan"
  timezone: string;                  // "PKT"
  status: string;                    // "Focused on Forward Deployed Engineering"
  hero: {
    greeting: string;                // "Hey, I'm"
    intro: { before: string; highlight: string; after: string }; // no dangerouslySetInnerHTML
    subcopy: string;
    tags: HeroTag[];
  };
  about: { heading: string; paragraphs: string[]; chips: { label: string; color: AccentColor }[]; nowLine: string; photo: Photo };
  stats: Stat[];
  howIWork: { title: [string, string]; note: string; steps: HowIWorkStep[] };
  services: Service[];
  tools: string[];                   // marquee list, in order
  workspacePhoto: Photo;
  footer: { copyrightYear: number; tagline: string };  // year is a constant (cacheComponents)
}

// ---- projects ----
export type ProjectVisualKind =
  | "support-agent" | "hitl-vault" | "ticket-dashboard" | "todo-chat" | "rag-book";

export interface Project {
  id: string;                        // "customer-success-ai"
  number: "01" | "02" | "03" | "04" | "05";
  title: string;                     // card title (reference copy)
  fullTitle: string;                 // longer name from the spec, used by the chatbot
  category: string;                  // "Agentic AI · Support"
  badge: { label: string; color: AccentColor };
  browserUrl: string;                // fake address-bar text in the visual
  summary: string;
  highlights: string[];
  nextUp?: string;                   // Tixly only
  stack: string[];
  visual: ProjectVisualKind;
  screenshot?: { src: string; alt: string };   // replaces the illustrated visual when set
  githubUrl: string;                 // "" = TODO
  demoUrl: string;                   // "" = TODO
}
export interface SketchbookProject {
  id: string; title: string; category: string; color: AccentColor;
  rotate: number; description: string; liveUrl: string; githubUrl: string;  // "" hides the link
}

// ---- experience / education / skills ----
export interface Experience { id: string; period: string; role: string; company: string; description: string }
export type EducationKind = "track" | "degree" | "leadership";
export interface Education {
  id: string; kind: EducationKind; eyebrow: string; title: string; institution: string;
  status?: string;                   // "ONGOING"
  description?: string; tags?: { label: string; color: AccentColor }[]; dark?: boolean;
}
export interface SkillGroup { id: string; label: string; color: AccentColor; description: string } // verbatim text

// ---- contact (all private values empty; Hafsa fills them) ----
export interface Contact {
  email: string; phone: string; linkedin: string; resumeUrl: string; github: string;
}

// ---- chatbot knowledge ----
export interface AssistantKnowledge {
  assistantName: string;             // "Hafsa's assistant"
  suggestedQuestions: string[];      // the 4 chips from the spec
  rules: string[];                   // answer-only-about-Hafsa, don't invent, no email/phone, refuse off-topic...
  unknownReply: string;              // used when data has no answer; points to the contact section
  extraFacts: { topic: string; fact: string }[];  // facts not covered elsewhere; empty to start
}
```

`contact.ts`: `email: ""`, `phone: ""`, `linkedin: ""`, `resumeUrl: ""`, `github: "https://github.com/Ibrahimhafsa"`.
`projects.ts`: `githubUrl`/`demoUrl` are `""` with `// TODO(Hafsa)` comments.
Sketchbook URLs for Furniro, Prime Properties and Cafe FoodieFiesta are copied from the reference.

`assistant-prompt.ts` takes profile, projects, experience, skills, education and the knowledge file. It deliberately never reads `contact.email` or `contact.phone`, so the model cannot leak what it never sees.

---

## 4. Theme tokens in Tailwind v4 (CSS-first, in `globals.css`)

`next/font/google` in `layout.tsx` exposes CSS variables (`--font-anton`, `--font-caveat`, `--font-inter`) on `<html>`. `@theme inline` points the Tailwind tokens at them.

```css
@import "tailwindcss";

@theme {
  /* spec colors */
  --color-ink: #141414;   --color-paper: #FBF9F4;  --color-paper-line: #ECE5D6;
  --color-card: #F6F3EC;  --color-yellow: #FFC72C; --color-coral: #FF6B4A;
  --color-green: #2FB36B; --color-mint: #8EE3A8;   --color-sky: #9CC8FF;
  --color-pink: #FF9EC7;  --color-lilac: #C9B6FF;  --color-peach: #FFB98A;
  --color-muted: #45413A; --color-body: #2E2B26;   --color-green-dark: #1F7A47;
  /* extra colors that appear in the reference but not in the spec table (see Q3) */
  --color-note-yellow: #FFF2B8; --color-note-green: #DFF7E7; --color-note-lilac: #EDE5FF;
  --color-sketch-blue: #E3EEFF; --color-ink-blue: #1F5FB8; --color-link-hover: #C2361A;

  /* hard shadows */
  --shadow-hard-sm: 2px 3px 0 var(--color-ink);   /* buttons, chips, nav */
  --shadow-hard-md: 3px 4px 0 var(--color-ink);   /* CTAs, stat stickers */
  --shadow-hard:    4px 4px 0 var(--color-ink);   /* cards */
  --shadow-hard-lg: 6px 6px 0 var(--color-ink);   /* notebook card */
  --shadow-hard-xl: 8px 8px 0 var(--color-ink);   /* project card */
  --shadow-polaroid: 4px 8px 18px rgb(20 20 20 / .18);

  /* animations: Tailwind generates animate-float, animate-wiggle, ... */
  --animate-float:   floaty 4.5s ease-in-out infinite;
  --animate-wiggle:  wig 3.2s ease-in-out infinite;
  --animate-marquee: marq 34s linear infinite;
  --animate-blink:   blink 1.4s ease-in-out infinite;
  --animate-bob:     bob .5s ease-in-out infinite;
  @keyframes floaty { 0%,100% { transform: translateY(0) rotate(var(--r,0deg)) } 50% { transform: translateY(-10px) rotate(var(--r,0deg)) } }
  @keyframes wig    { 0%,100% { transform: rotate(-7deg) } 50% { transform: rotate(7deg) } }
  @keyframes marq   { to { transform: translateX(-50%) } }
  @keyframes blink  { 0%,100% { opacity: 1 } 50% { opacity: .25 } }
  @keyframes bob    { 0%,100% { transform: translateY(0) } 50% { transform: translateY(-3px) } }
}

@theme inline {
  --font-display: var(--font-anton), Impact, sans-serif;
  --font-hand:    var(--font-caveat), cursive;
  --font-sans:    var(--font-inter), system-ui, sans-serif;
}
```

Custom utilities (`@utility`), each used in many places:
- `sticker`: the stacked white `drop-shadow(±2px)` outline plus the soft `3px 5px 0 rgba(20,20,20,.18)`.
- `hazard` / `hazard-inverse`: the 45° stripe gradients, 16px tall.
- `lined-paper`: `linear-gradient(paper-line 1px, transparent 1px)` at `100% 32px`, applied to `<body>`.
- `heading-shadow-yellow` / `heading-shadow-pink`: the `text-shadow` values for hero and work.

Conventions:
- Borders: `border-2 border-ink` (use `border-[1.5px]` for chips).
- Rotations: Tailwind arbitrary values like `-rotate-[9deg]` or an inline style from the data's `rotate` number.
- `AccentColor` maps to classes through one lookup object in `lib/cn.ts` (`bg-yellow`, `bg-coral`, ...). The full class strings are written out in that file so Tailwind's scanner sees them (no dynamically built class names).
- Reduced motion: one global `@media (prefers-reduced-motion: reduce)` block sets `animation: none !important` on `.animate-*` classes and turns off CSS transitions on work cards and the robot. Marquee shows its first, static state.
- Body wrapper uses `overflow-x: clip`, not `hidden`. `hidden` creates a scroll container and silently breaks `position: sticky`, which Selected Work depends on.
- Fonts: Anton 400, Caveat 700 only, Inter variable (400–800). All `display: "swap"`. Replace the Geist boilerplate.

---

## 5. Selected Work: technical approach

**Single source of truth = page scroll.** The reference keeps `idx` and `p` in state and lets the dots overwrite them, which can drift from the real scroll position. I'll make the scroll position authoritative.

**Structure (desktop, `md` and up, motion allowed)**
```
<section id="work"> hazard bar
  <div ref=track  style="height: calc(stageHeight + 2300px)">   // reference: 3300 - 1005 ≈ 2295 of scroll travel
    <div class="sticky top-0 overflow-hidden" style="height: stageHeight">
      heading + <Road/> + <RoadRobot/>
      perspective(1800px) stack of 5 <article> pages
      ← dots →
  </div>
  sketchbook grid, hazard bar
```

**Scroll progress.** Framer Motion's `useScroll({ target: track, offset: ["start start", "end end"] })` gives `scrollYProgress` 0→1 across exactly the sticky range. That matches the reference's `-rect.top / (height - stage)`.

**Active project.** `useMotionValueEvent(progress, "change")` computes `idx = min(4, floor(p*5))` and calls `setIdx` only when it changes (at most 4 renders per pass). The robot does not go through React state.

**Card flip.** For each card, `d = i - idx` (clamped to ±2):
- `transform: translateX(d*60%) rotateY(-d*38deg) scale(d===0 ? 1 : .84)`
- `opacity: |d|>1 ? 0 : d===0 ? 1 : .65`
- `z-index: 10-|d|`
- `filter: saturate(d===0 ? 1 : .3)`
- `pointer-events` only on the active card.

It uses CSS transitions (`transform .8s cubic-bezier(.2,.8,.2,1)`, opacity/filter `.6s`) as in the reference, so there is no per-frame JS. The pose is computed in `lib/work-progress.ts` as a pure function. Inactive cards get `inert` + `aria-hidden` so keyboard focus can't reach hidden links.

**Robot on the road (`lib/road-path.ts`, pure, no DOM).**
- The road geometry lives in one place: the two cubic segments from the reference in 1440×120 viewBox space, `S1 = [-20,75, 220,15, 380,115, 640,70]` and `S2 = [640,70, 900,25, 1100,15, 1460,60]`. `Road.tsx` renders its `d` string from this same data, so the drawn road and the robot's path can't diverge.
- `pointAt(u)` evaluates the bezier. `angleAt(u)` uses a ±0.01 finite difference and clamps to ±22°.
- `u = clamp(0.02 + p*0.98, 0.02, 1)`. Past `p > 0.9` an extra `(p-.9)/.1 * 8` percent is added to `left`, so the robot passes the finish flag (at 93%, hidden below `md`) and leaves the right edge.
- Hand-rolled bezier, not `getPointAtLength`: it matches the reference's pacing exactly, runs without the DOM, and needs no layout read.
- `RoadRobot` gets `left`, `top`, `rotate` from `useTransform(progress, fn)` and applies them through `motion.div style`. A light `useSpring` replaces the reference's 0.25s linear CSS transition. The inner SVG has the CSS `bob` animation. `transform-origin: 50% 100%`.
- Small fidelity fix: the road SVG uses `preserveAspectRatio="none"`, so the real slope on a very wide screen is shallower than in viewBox space. I scale `dx` by `containerWidth/1440` when computing the tilt, so the robot follows the drawn road at 1280, 1440 and 1920. Position math is unchanged.

**Dots and arrows.** They don't set state directly. They call `window.scrollTo({ top: trackTop + ((i + .5)/5) * scrollRange })`, smooth normally, instant under reduced motion. The scroll handler then updates the cards and the robot, so the robot also moves backward when you go to an earlier project. Both buttons have `aria-label`, the active dot has `aria-current`, and a visually hidden `aria-live="polite"` line announces the project. That keeps the "no extra visible labels" rule.

**Stage height.** The reference stage is a fixed 1005px, which is taller than most laptop viewports (about 650–900px), so the bottom controls would be cut off by `overflow: hidden`. The stage will be `100svh`, and if the viewport is shorter than the design height the inner content is scaled down with a CSS transform (ratio `100svh / 1005`) so nothing is clipped. (See Q5.)

**Mobile and reduced motion (`WorkCarousel`).** Chosen with CSS only, so there is no hydration flash:
- Pinned stage: `hidden md:block motion-reduce:hidden`.
- Carousel: `md:hidden motion-reduce:block`.
- The carousel shows one card at a time, prev/next buttons, a swipe gesture (Framer `drag="x"` with a threshold) and the `01 / 05` counter from the mobile reference. The road is static and decorative.
- Reduced motion therefore means no scroll-jacking, no flip transitions (instant swap), robot parked at the finish, and no float/bob/marquee. Both layouts render the same `ProjectCard` nodes, which are Server Components passed in as children, so no extra client JS.

**Performance / pitfalls.**
- `will-change: transform` only on the cards and robot.
- No `getBoundingClientRect` in scroll handlers.
- Check iOS Safari `svh` behaviour.
- `#work` anchor lands at progress 0.
- Navbar scrollspy must treat the whole tall section as "Work".

---

## 6. Build order (Phases 2–8)

Per `CLAUDE.md`, each phase starts with a short file plan for approval and ends with `npm run lint`, `npm run build` and a summary.

| Phase | Scope |
|---|---|
| **2. Foundation** | Add `motion` (see section 7). Replace Geist with Anton/Caveat/Inter. `globals.css` tokens, utilities, keyframes, reduced-motion rules. `data/types.ts` and all `data/*.ts` with real copy from the reference, empty contact fields, TODO URLs. `lib/cn.ts`, `contact-links.ts`. UI primitives (`StickerTag`, `Chip`, `Polaroid`, `HazardStripe`, `Button`, `SectionHeading`). All sticker SVGs. `.env.example` + `.gitignore` exception. Empty-ish `page.tsx`. |
| **3. Top of page** | `Navbar` (scrollspy, mobile menu), `Hero` (stickers hidden below `md`), `About`, `HowIWork`, `ToolsMarquee`. |
| **4. Selected Work, static** | `ProjectCard`, the 5 `ProjectVisual`s (incl. optional screenshot via `next/image`), `SketchbookCard` grid, yellow section with hazard bars, `Road` drawing, `WorkCarousel` (mobile layout) rendered at all sizes. |
| **5. Selected Work, scroll-linked** | `road-path.ts`, `work-progress.ts`, `WorkStage` (sticky, progress, flip), `RoadRobot`, `FinishFlag` exit, dots/arrows via `scrollTo`, stage-fit scaling, reduced-motion switch. Unit-testable pure functions. |
| **6. Remaining sections** | `WhatIDo`, `Experience`, `Education`, `Skills`, `Contact` (+ form per Q6, hide empty links) and `Footer`. |
| **7. Chatbot** | `assistant-knowledge.ts` and `assistant-prompt.ts`; `api/chat/route.ts` (validation, history/length caps, rate limit, streaming, missing-key response); `ChatWidget` and `ChatMessage` (streaming render, chips, error and unconfigured states, focus management, Esc to close). |
| **8. Polish & launch** | Responsive pass at 375/768/1280/1440. Accessibility audit (contrast ≥ 4.5:1, 44px targets, focus rings, landmarks). Reduced-motion audit. Metadata, Open Graph, favicon. `next/image` sizes. Lighthouse. Vercel env setup, README. |

---

## 7. Dependencies

| Package | Why |
|---|---|
| `motion` (npm name of Framer Motion, v12+) | Required by `CLAUDE.md` for `useScroll`/`useTransform`/`useSpring` and swipe drag. Import from `motion/react`. The `framer-motion` package is the older name of the same library. (See Q2.) |
| `openai` (Phase 7 only) | Official SDK gives typed streaming. Alternative is zero-dependency raw `fetch` + SSE parsing. I recommend the SDK because parsing stream chunks by hand is easy to get wrong. |

Not adding: Zod (a ~15-line manual validator is enough), `clsx`/`tailwind-merge` (own `cn`), Upstash/Redis (in-memory limiter first, see Q7), icon libraries (inline SVGs per spec), a form service (see Q6).

---

## 8. Questions and gaps in the spec

1. **GitHub button rule conflict.** §4 says hide the button when `githubUrl` is empty *and* fall back to the profile URL `https://github.com/Ibrahimhafsa`. Which do you want? My plan: show "View on GitHub ↗" pointing at the profile when the project URL is empty (as in the reference), and show a "Live demo" button only when `demoUrl` is set.
2. **Package name.** `CLAUDE.md` says Framer Motion. OK to install the current `motion` package (same library, `motion/react` imports)?
3. **Extra colors.** The reference uses colors that are not in the spec table: `#FFF2B8`, `#DFF7E7`, `#EDE5FF` (sticky notes and service cards), `#E3EEFF` (education ruling), `#1F5FB8` ("to:" line), `#C2361A` (link hover), `#8B6CF0` (note "03" number), plus greys for placeholders. I'll add them as tokens. OK?
4. **Mobile vs desktop copy.** The mobile reference uses shorter text (About paragraph, project summary, "CS & Chemistry Teacher", "swipe to flip the pages →", "01 / 05"). The spec says to use exact desktop copy, and also says "no extra labels / no 'project 1 of 5'". Should mobile use the desktop copy, and should I keep the mobile "swipe to flip…" hint and counter? My default: desktop copy everywhere, keep the mobile counter and swipe hint (they are on mobile only), no labels on desktop.
5. **Pinned stage on short screens.** The reference stage is a fixed 1005px tall. On a 768px-high laptop that would clip the controls. I plan to fit it to `100svh` by scaling content down. Acceptable, or do you prefer a different approach (e.g. compact card height on short screens)?
6. **Contact form.** The reference form button does nothing, and the spec doesn't say where messages go. Options: (a) mailto link built from `contact.email` (hidden while empty), (b) a Route Handler that sends via a service you choose, (c) keep it visual-only for now. Which one? And should the whole "Drop a message" card be hidden until a destination exists?
7. **Rate limiting.** An in-memory per-IP limiter on Vercel serverless is only best-effort (each instance has its own memory). Fine for a portfolio, or do you want a shared store later?
8. **Chatbot details.** (a) Confirm the model is set only via `OPENAI_MODEL` with no default in code. (b) Max message length 500 chars, history last 10 messages, about 20 requests per IP per 10 minutes. OK?
9. **"swap in a real screenshot" note.** The reference has a pink Caveat label on each project visual. I'll show it only when the project has no `screenshot`, and drop it once you add one. Or remove it entirely?
10. **Sample numbers in the illustrated visuals.** The Tixly mock shows 12 / 5 / 28 tickets, and other mocks show sample tasks and file names. These are decorative UI mockups, not claims, but your "no fake metrics" rule is strict. Keep them as in the design, or neutralise the numbers?
11. **"Live book" badge on project 05.** It claims the book is live, yet `demoUrl` is empty. Keep the badge, or should it read something else until you add the link?
12. **Titles.** Spec §4 uses longer names ("AI Employee – Human-in-the-loop Task Automation", "Physical AI & Humanoid Robotics Book"), while the reference cards use shorter ones ("AI Employee: Human-in-the-loop", "Physical AI & Robotics Book"). Plan: cards show the reference text, the chatbot gets the longer name. OK?
13. **Résumé.** With `resumeUrl` empty, the hero "Résumé ↓" button and the contact "RÉSUMÉ" button are hidden. Confirm that is what you want, or should the hero button stay and scroll to Contact?
14. **Photos.** `hafsa.jpg` and the workspace photo don't exist yet. Placeholders ("Your photo here") will show until `photo.src` is filled in. Is that fine for the interim, and what should the alt text say?
15. **Mobile nav.** The mobile reference has a hamburger button but no menu design. I'll build a simple sticker-style dropdown with the same 5 links. OK?
16. **Breakpoints.** The reference hides stickers at ≤ 820px; Tailwind `md` is 768px. Use `md` (as `CLAUDE.md` says)?
17. **Sections missing from the mobile reference** (How I Work, marquee, What I Do, Skills, most of Education, form). I'll stack the desktop versions responsively. OK?

---

## 9. Decisions (user answers; these override anything above)

1. GitHub button falls back to `https://github.com/Ibrahimhafsa` when `githubUrl` is empty. "Live demo" shows only when `demoUrl` is set.
2. Use the `motion` package (`motion/react`).
3. Extra reference colors are added as tokens.
4. Desktop copy everywhere. Mobile only: keep the "01 / 05" counter and the "swipe to flip the pages →" hint. No labels on desktop.
5. Stage design height is about 900px (not 1000px) and fits `100svh` by scaling, never below 0.72. Below that (window shorter than about 650px) the carousel layout is used instead. Test sizes: 1366×657, 1280×800, 1440×1000.
6. Contact form = mailto link built from `contact.email`. While email is empty, hide the whole "Drop a message" card. Every contact button/link (including both Résumé buttons) is hidden while its value is empty.
7. In-memory rate limiting is fine.
8. Model only from `OPENAI_MODEL`; "not configured" state if missing. 500 chars, last 10 messages, 20 requests per IP per 10 minutes.
9. The "swap in a real screenshot" label is removed completely, never shown.
10. Keep the sample numbers and file names in the mockups.
11. Project 05 badge reads "RAG platform" (not "Live book").
12. Missing mobile sections: stack the desktop versions responsively.
13. Titles (Q12 of section 8), photo placeholders, mobile dropdown menu, `md` breakpoint, and the cards/chatbot title split are accepted as proposed.

Housekeeping after approval: save this plan (with decisions) to `docs/PLAN.md`; add "Read docs/PLAN.md before every phase." to `CLAUDE.md`.

## Phase 2 file list (to be shown again before building)
Create/change: `package.json` (+`motion`), `.gitignore` (`!.env.example`), `.env.example`, `src/app/layout.tsx`, `src/app/globals.css`, `src/app/page.tsx` (minimal placeholder), `src/data/{types,profile,projects,experience,skills,education,contact,assistant-knowledge}.ts`, `src/lib/{cn,contact-links}.ts`, `src/components/ui/{StickerTag,Chip,Polaroid,HazardStripe,Button,SectionHeading}.tsx`, `src/components/stickers/*.tsx`, `docs/PLAN.md`, `CLAUDE.md` (one line). Then `npm run lint` and `npm run build`, summary, STOP (no Phase 3).

## Verification (for later phases)
Each phase: `npm run lint`, `npm run build`, run `npm run dev` and check at 375 / 768 / 1280 / 1440 widths. Phase 5 also needs a manual scroll test: forward and back, dots, arrows, reload mid-scroll, reduced-motion on. Phase 7 needs tests with and without `OPENAI_API_KEY`, an oversized message, rapid requests (rate limit), and a check that no email/phone appears in the prompt.
