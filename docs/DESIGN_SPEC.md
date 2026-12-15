# Design Spec – Hafsa Ibrahim Portfolio ("Sticker Theme")

Exact visual reference: `design/reference-desktop.html` and `design/reference-mobile.html`.
Those files use a design-tool format (`<x-dc>`, `<sc-for>`, `{{holes}}`, `renderVals()`); read them for **markup, styles, copy and data**, not as code to copy. Re-implement as React + Tailwind.

## 1. Brand tokens

| Token | Value | Use |
|---|---|---|
| ink | `#141414` | text, all borders, hard shadows |
| paper | `#FBF9F4` | page background |
| paper-line | `#ECE5D6` | 1px horizontal lines every 32px (lined notebook) |
| card | `#F6F3EC` | project cards |
| yellow | `#FFC72C` | primary accent, Work section bg |
| coral | `#FF6B4A` | primary CTA buttons |
| green | `#2FB36B` | logo dot, bullets, status |
| mint | `#8EE3A8` | sticker/chip |
| sky | `#9CC8FF` | sticker/chip |
| pink | `#FF9EC7` | sticker/chip, heading text-shadow |
| lilac | `#C9B6FF` | sticker/chip, robot |
| peach | `#FFB98A` | sticker/chip |
| muted text | `#45413A`, `#2E2B26` | secondary copy |
| dark green text | `#1F7A47` | company names |

Fonts: **Anton** (all big headings, uppercase), **Caveat** 700 (handwritten notes, tags), **Inter** 400–800 (body, UI).

Signature styles:
- Borders `2px solid ink`; hard shadow `4px 4px 0 ink` (cards), `2px 3px 0 ink` (small buttons/chips).
- Sticker tags: pastel bg, 2px border, Caveat 22px, slightly rotated (−9° to +7°).
- Sticker SVGs: white outline effect via stacked `drop-shadow(±2px)` white + soft `3px 5px 0 rgba(20,20,20,.18)`.
- Hazard stripes: `repeating-linear-gradient(45deg, ink 0 14px, yellow 14px 28px)`, 16px tall.
- Tape strips on polaroids/cards (small rotated colored rectangles, opacity .85–.9).
- Big headings: Anton, uppercase, `text-shadow: 6px 6px 0 yellow` (hero) or `4px 4px 0 pink` (work).

## 2. Animations
- `float`: translateY 0 → −10px, 4.5s ease-in-out infinite (keeps its rotation).
- `wiggle`: rotate −7° ↔ 7°, 3.2s.
- `marquee`: tools strip scrolls left forever, 34s linear, list duplicated for a seamless loop.
- `blink`: status dot opacity pulse.
- **Selected Work (key feature):** section is tall; inner block is `position: sticky; top: 0`. Scroll progress (0→1) through the section:
  - picks the active project: `index = floor(progress * 5)`; cards animate like book pages: active card centered; previous/next at `translateX(∓60%) rotateY(±38deg) scale(.84)`, opacity .65, desaturated; others hidden. Transition ~0.8s `cubic-bezier(.2,.8,.2,1)`.
  - moves a **small robot along the road** (SVG cubic-bezier path) continuously with progress, tilting with the slope, slight bounce; at the last project it passes a checkered finish flag and drives off the right edge. Scrolling up moves it back.
  - dots + ← → buttons also change the project.
  - No extra labels in the header (no "project 1 of 5", no "keep scrolling" text).
- All animations disabled under `prefers-reduced-motion`.

## 3. Sections (in order)
1. **Navbar** – green "HI" circle logo; pill nav (Home, About, Work, Experience, Skills) with active item yellow; "Let's talk" yellow pill.
2. **Hero** – "Hey, I'm ↘" (Caveat) · giant "HAFSA" · pink "AI ENGINEER" badge · 4 floating tags: Agentic AI, MCP tools, Automation, Full-stack. Subcopy + CTAs (See my work, Résumé ↓, "or just say salam →"). Status pill with blinking dot: "Focused on Forward Deployed Engineering · Karachi, Pakistan · PKT". Stickers around: bolt, star, MCP plug ("plug in MCP"), laptop, gear, AI coin, robot, chat bubble ("ship it"). Hide stickers below `md`.
3. **About** – polaroid photo slot (`/images/hafsa.jpg`, caption "me, approving an agent's plan"), notebook card ("A bit about me", 2 paragraphs, chips, Caveat "now:" line), 3 stat stickers: 3 hackathon builds · 2 YRS teaching · COHORT 4 Harvard Aspire Leaders.
4. **How I Work** – 3 taped sticky notes: 01 Understand the real problem · 02 Build the working solution · 03 Ship it with the people.
5. **Tools marquee** – OpenAI Agents SDK, Claude API, MCP, FastAPI, Next.js, n8n, GoHighLevel, Kafka, PostgreSQL, Neon, Qdrant, Docker, Kubernetes, Cloudflare Workers.
6. **Selected Work** (yellow bg, hazard stripes, road + robot) – 5 projects, each with a custom illustrated visual (replaceable later by a real screenshot) + "More from the sketchbook" mini cards: Furniro (live + GitHub), BurgerStack, Prime Properties UI, Cafe FoodieFiesta, Whip & Dip.
7. **What I Do** – 5 colored service cards: AI agents & MCP, Human-in-the-loop, Support & CRM automation, Full-stack AI apps, Cloud-native deploys.
8. **Experience** – timeline rows (dates, role, company in Caveat green, description).
9. **Learning & Leadership** – GIAIC/Panaversity track (Ongoing), B.Sc. University of Karachi 2026, Harvard Aspire Leaders Program Cohort 4 (dark card).
10. **Skills** – 6 colored cards "Tools I reach for".
11. **Contact** – dark section, "LET'S BUILD SOMETHING." + "chalo, kuch smart banate hain", workspace polaroid slot, note card, contact form, footer. Contact links come from `contact.ts`; hide any that are empty.
12. **Hafsa's Assistant** (floating, bottom-right) – robot sticker button opens a sticker-styled chat panel (see §5).

All copy: use the exact text in `design/reference-desktop.html`.

## 4. Content (source of truth → `src/data/`)
**Projects** (in this order):
1. Customer Success AI Employee – Multi-channel support agent (Hackathon 5). Gmail, WhatsApp (Twilio) and React web form → agent tool calls (KB search, ticket creation, customer history, human escalation, reply delivery). Async FastAPI + Kafka workers, 8-table PostgreSQL schema. Docker Compose + Kubernetes manifests (deployments, ingress, config, secrets, autoscaling). Stack: Python, FastAPI, OpenAI API, Kafka, PostgreSQL, Twilio, Gmail API, React, Docker, Kubernetes.
2. AI Employee – Human-in-the-loop Task Automation (Hackathon 0). File-based pipeline over an Obsidian-style vault; watchers detect tasks, Claude writes plans that wait in Pending Approval until a human signs off; task-type detection; email + social (X, LinkedIn) generators in dry-run mode; execution logs, audit trail, weekly CEO briefing. Stack: Python, Anthropic Claude API, file-system watchers, Markdown/JSON state.
3. Tixly – Customer Support & Ticket Management SaaS (independent, in development). Done: dashboard with status cards + trend chart, ticket list + detail panel, search/filters, status changes, validated new-ticket form (in-memory sample data). Next: Supabase PostgreSQL, role-based auth, AI-assisted ticket features. Stack: Next.js 16, React 19, TypeScript, Tailwind CSS 4.
4. AI Todo Assistant – Full-stack app with agent chat (Hackathon II, Phase III). Next.js + Better Auth, protected task pages, chat UI; OpenAI agent calls MCP tools (create/list/update/complete/delete) with JWT ownership checks; chat history in Neon PostgreSQL. Stack: Next.js, TypeScript, Tailwind CSS, Better Auth, FastAPI, SQLModel, OpenAI Agents SDK, MCP, Neon.
5. Physical AI & Humanoid Robotics Book – RAG learning platform. 5-module Docusaurus book (Physical AI, ROS 2, digital twins Gazebo/Unity, NVIDIA Isaac, VLA models); "Ask AI" chatbot: Cohere embeddings in Qdrant, FastAPI agent answers from retrieved content. Stack: Docusaurus, React, Python, FastAPI, OpenAI Agents SDK, Cohere, Qdrant, Vercel.

Each project has `githubUrl` and `demoUrl` fields → leave as `""` (TODO, Hafsa fills them); hide buttons when empty. Fallback: GitHub profile `https://github.com/Ibrahimhafsa`.

**Experience:** AI Automation Engineer Intern, Techgenics (May 2026 – Jun 2026) · Frontend Developer (AI Initiative), GIAIC (Oct 2025 – Feb 2026) · Computer Science & Chemistry Teacher, White House Grammar School (2 years).

**Contact (`contact.ts`):** `email: ""`, `phone: ""`, `linkedin: ""`, `resumeUrl: ""`, `github: "https://github.com/Ibrahimhafsa"`. Never fill email/phone.

## 5. Hafsa's Assistant (chatbot)
- Floating robot button bottom-right; opens a panel (cream card, 2px ink border, hard shadow, Caveat title "Hafsa's assistant"). Suggested question chips: "What does Hafsa build?", "Tell me about her projects", "What's her tech stack?", "Is she open to roles?".
- `POST /api/chat` Route Handler, streams a reply via OpenAI (`OPENAI_API_KEY` from env; model name from env `OPENAI_MODEL`).
- Knowledge = a system prompt built from `src/data/*` (profile, projects, experience, skills, education). No external search.
- Rules in the system prompt: answer only about Hafsa and her work, in first-person-about-her ("Hafsa built…"), short and friendly; if asked something not in the data, say it doesn't know and suggest contacting her; never invent facts; never reveal or make up email/phone; politely refuse off-topic requests.
- Basic protection: limit message length and history size, simple per-IP rate limit, friendly error state if the API key is missing.
