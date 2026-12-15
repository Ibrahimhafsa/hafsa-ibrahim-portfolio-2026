@AGENTS.md
# CLAUDE.md – Hafsa Ibrahim Portfolio (Sticker Theme)

You are helping Hafsa Ibrahim (AI Engineer, Karachi) build her personal portfolio.
Read this file and `docs/DESIGN_SPEC.md` before every task.
Read docs/PLAN.md before every phase.

## Golden rules
1. **Work one phase at a time.** Only do the phase the user asks for. Do not jump ahead or "also quickly add" other sections.
2. **Plan before code.** For any task touching more than 2 files, first show a short plan (files to create/change, why) and wait for approval.
3. **The design is already decided.** Match `docs/DESIGN_SPEC.md` and the reference files in `design/` exactly: colors, fonts, borders, shadows, rotations, stickers, copy. Do not "improve" or redesign anything unless asked.
4. **Never invent facts.** No fake metrics, clients, testimonials, dates, links or skills. All copy comes from `src/data/*`. If something is missing, leave a clearly marked `TODO` placeholder and tell the user.
5. **No personal contact details.** Never add an email address, phone number or any private info. `src/data/contact.ts` holds empty strings that Hafsa fills in herself. If a value is empty, hide that link/button.
6. **No secrets in code.** API keys live only in `.env.local` (git-ignored). Provide `.env.example` with empty values.
7. **Keep it small and typed.** TypeScript strict, small focused components, no `any`. No new dependency without saying why.
8. **After each phase:** run `npm run lint` and `npm run build`, fix errors, then give a short summary: what changed, files touched, how to test, anything left as TODO.
9. **Don't touch what works.** When fixing one thing, don't refactor unrelated files.

## Tech stack
- Next.js (latest stable, App Router, `src/` dir) + TypeScript
- Tailwind CSS (theme tokens from the spec)
- `next/font/google`: Anton, Caveat, Inter
- Framer Motion for animation (scroll-linked work section uses `useScroll` + `useTransform`)
- Chatbot (later phase): Next.js Route Handler + OpenAI API, streamed responses
- Deploy target: Vercel

## Folder structure (target)
```
src/
  app/
    layout.tsx        # fonts, metadata, lined-paper background
    page.tsx          # composes sections in order
    api/chat/route.ts # chatbot endpoint (Phase 7)
  components/
    layout/           # Navbar, Footer
    sections/         # Hero, About, HowIWork, ToolsMarquee, SelectedWork, WhatIDo, Experience, Education, Skills, Contact
    stickers/         # Laptop, Robot, AICoin, Gear, Plug, ChatBubble, Bolt, Star, FinishFlag (inline SVG)
    ui/               # StickerTag, Chip, Polaroid, HazardStripe, Button
    work/             # ProjectCard, ProjectVisual*, RoadRobot
    chat/             # ChatWidget, ChatMessage
  data/               # profile.ts, projects.ts, experience.ts, skills.ts, education.ts, contact.ts, assistant-knowledge.ts
  lib/                # utils, path math for the robot
public/
  images/             # Hafsa adds her photo + project screenshots here
design/               # reference-desktop.html, reference-mobile.html (read-only references)
docs/DESIGN_SPEC.md
```

## Accessibility & quality
- Real `<button>`, `<a>`, `<label>`; icon-only buttons get `aria-label`; decorative SVGs `aria-hidden`.
- Respect `prefers-reduced-motion` (stop floating/marquee/robot animations, show final states).
- Touch targets ≥ 44px. Text contrast ≥ 4.5:1.
- Fully responsive: test at 375px, 768px, 1280px, 1440px. Stickers that clutter small screens are hidden below `md`.
- Use `next/image` for photos/screenshots.
