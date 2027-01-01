# RudraOS — A Self-Building Agentic Portfolio

Interactive developer portfolio for **Rudra Tiwari** (`rudratiwari.me`) where six animated multiplayer AI agent cursors collaboratively assemble the real React UI, SVG layout guides, and interactive Three.js solar system in front of the visitor.

Legacy views remain accessible alongside the new homepage:
- `/` — **RudraOS** self-building agentic portfolio (Next.js App Router)
- `/2d` (or `/accessible`) — Minimalist box-free 2D portfolio with circular dark/light View Transition reveal
- `/portfolio` (with `/portfolio/:slug` deep links) — Classic 3D solar system explorer

---

## Features

- **Six Autonomous-Style Visual Agents** (Architect, Content Writer, Visual Designer, Project Engineer, Interaction Engineer, QA Engineer) coordinated on a deterministic GSAP master timeline with curved Bezier paths, typing carets, Figma-style selection boxes, alignment guides, resize handles, click ripples, and QA checkmarks.
- **Interactive 3D Plasma Solar System** built with Three.js / React Three Fiber / Drei — evolving progressively during construction (energy particle → ring → wireframe → particle sphere → plasma core → orbital rings → planets → lighting). Clicking planets navigates to sections.
- **Scroll-Triggered Section Assembly** — Experience timeline, project grid, interactive skill network, ViTPose vs ResNet research preview (citing published Xu et al., NeurIPS 2022 Table 2 results), and contact section assemble once per session without scroll-locking.
- **AI Command Bar (`Ctrl+K` / `Cmd+K`)** — Structured, allowlisted UI actions (`backend`, `ai`, `barternow`, `compare`, `projects`, `experience`, `skills`, `research`, `contact`, `resume`, `recruiter`, `rebuild`). Works immediately in **Demo Mode** without API keys, and optionally streams tool-calling answers via **OpenAI + Vercel AI SDK** on the server (`/api/chat`) when `OPENAI_API_KEY` is configured.
- **Recruiter Mode** — Reconfigures the page into a resume-first view with local job-description keyword matching against documented skills and projects (no arbitrary match scores).
- **Skip Intro, Pause/Resume & Replay Build** — Full intro runs on first visit, immediately skippable and replayable on demand. Respects `prefers-reduced-motion` and keeps all overlays `pointer-events: none`.

---

## Tech Stack

- **Framework**: Next.js 16 (App Router, Turbopack), React 19, TypeScript (strict mode)
- **Styling & Fonts**: Tailwind CSS, CSS Modules, `geist` (`Geist Sans` & `Geist Mono`)
- **Animation**: GSAP (master & section timelines), Motion for React
- **3D**: Three.js, React Three Fiber, React Three Drei
- **State & Validation**: Zustand, Zod
- **AI (optional server mode)**: Vercel AI SDK (`ai`), `@ai-sdk/openai`
- **Testing & Quality**: Vitest, ESLint, Puppeteer Core

---

## Getting Started

### Prerequisites
- Node.js 22+
- npm 10+

### Installation

```bash
npm install
cp .env.example .env.local
```

Leave `OPENAI_API_KEY` blank to run in **Demo Mode** (all commands, navigation, filtering, recruiter mode, and construction animations work locally without any API key). To enable live streaming AI responses:

```env
OPENAI_API_KEY=your_openai_api_key
OPENAI_MODEL=gpt-4.1-mini
```

Never prefix the key with `NEXT_PUBLIC_`.

### Commands

| Command | Description |
| :--- | :--- |
| `npm run dev` | Start Next.js development server |
| `npm run build` | Build production Next.js app |
| `npm run start` | Serve production build |
| `npm run typecheck` | Run TypeScript checks (`tsc --noEmit`) |
| `npm run lint` | Run ESLint across `src` and `tests/unit` |
| `npm test` | Run Vitest unit tests |
| `npm run legacy` | Run legacy Vite dev server |

---

## Architecture Overview

```text
src/
├── app/
│   ├── layout.tsx              # Root metadata and Geist fonts
│   ├── page.tsx                # RudraOS entry (pre-reserves intro layout)
│   ├── globals.css             # Design tokens and responsive layout rules
│   ├── classic/page.tsx        # Hosts legacy /2d and /portfolio SPA routes
│   └── api/chat/route.ts       # Server-only streaming AI endpoint + rate limit
├── components/
│   ├── agents/                 # AgentCursor overlay, blueprint guides, controls
│   ├── ai/                     # Ctrl+K CommandBar & streaming preview
│   ├── portfolio/              # Navbar, Hero, Projects, Experience, Skills, Research, Contact, Recruiter
│   ├── three/                  # R3F SolarSystem, shaders, clock, sky
│   ├── fallback/               # Minimalist box-free 2D portfolio view
│   └── ui/                     # Legacy 3D explorer UI
├── data/
│   ├── profile.ts              # Centralized identity, bio, experience, education, skills, certs
│   ├── projects.ts             # Project records, featured list, display names
│   └── worlds.ts               # Legacy 3D celestial section mapping
├── lib/
│   ├── agents/                 # Agent definitions, scheduler, blueprint, cursors, master & section timelines
│   └── ai/                     # Allowlisted actions, local demo engine, prompt, rate limiter, stream client
└── store/                      # Zustand stores (portfolio UI state & legacy universe state)
```

### Editing Portfolio Information

All personal data, experience, education, skills, certifications, and projects are centralized:
- **Profile, Experience, Education, Skills, Certifications, Links**: edit [src/data/profile.ts](src/data/profile.ts)
- **Projects & Featured List**: edit [src/data/projects.ts](src/data/projects.ts)
- **AI Demo Responses & Commands**: edit [src/lib/ai/actions.ts](src/lib/ai/actions.ts) and [src/lib/ai/demo.ts](src/lib/ai/demo.ts)

Only verified facts should be added; do not commit private credentials or fabricated metrics.

---

## Deployment

### Vercel (Recommended)
1. Push this repository to GitHub.
2. Import the project in Vercel (Next.js preset is detected automatically).
3. *(Optional)* Add `OPENAI_API_KEY` and `OPENAI_MODEL` under **Project Settings → Environment Variables** to enable live AI responses; omit them to deploy in Demo Mode.
4. Deploy. Static pages (`/`, `/classic`) are prerendered and `/api/chat` runs dynamically on the server.
