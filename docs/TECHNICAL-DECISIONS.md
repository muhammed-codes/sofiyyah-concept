# SOFIYYAH CONCEPT — Technical Decisions (ADR Log)

## ADR-001: Next.js App Router + React Server Components
- **Decision:** Use Next.js (App Router) with React Server Components as the default for all pages and static sections, reserving `"use client"` strictly for interactive islands (`MobileNav`, `PortfolioExplorer`, `Accordion`, `EnquiryForm`, `ConsultationForm`).
- **Rationale:** Minimizes client-side JavaScript, maximizes Core Web Vitals and SEO crawlability, and cleanly separates server-side API form handling from static editorial content.

## ADR-002: Tailwind CSS v4 with Semantic CSS Custom Properties
- **Decision:** Use Tailwind CSS v4 configured via `@theme` in `src/app/globals.css`, mapping all brand palette hex values once into semantic variables (`--color-canvas`, `--color-surface`, `--color-ink`, `--color-accent`, `--color-accent-strong`, `--color-border`, etc.).
- **Rationale:** Zero runtime CSS-in-JS overhead, rapid responsive grid composition, and strict enforcement of the rule against hardcoded colours anywhere in component files.

## ADR-003: Minimal, Justified Dependency Footprint
- **Selected Production Dependencies:**
  - `next`, `react`, `react-dom` — Core framework.
  - `zod` — Type-safe client & server validation for enquiry and consultation forms.
  - `lucide-react` — Crisp, lightweight geometric UI icons (arrows, menu, close, chevrons, mail, message) with tree-shaking.
- **Selected Dev Dependencies:**
  - `typescript`, `@types/node`, `@types/react`, `@types/react-dom`
  - `tailwindcss`, `@tailwindcss/postcss`, `postcss`
  - `eslint`, `eslint-config-next`
  - `vitest`, `@vitejs/plugin-react`
- **Explicitly Excluded:** Heavy animation frameworks (Framer Motion / GSAP), UI component kits that impose generic aesthetics, third-party calendar embeds, or paid CMS platforms. Native CSS transitions + `prefers-reduced-motion` provide cleaner performance and exact editorial control.

## ADR-004: Form Delivery & Spam Protection Strategy
- **Decision:** Use Next.js Route Handlers (`/api/enquiry`, `/api/consultation`) with Zod validation, a hidden honeypot field (`website`), lightweight in-memory IP rate limiting, and Resend HTTP API (`fetch("https://api.resend.com/emails")`) when `RESEND_API_KEY` is present.
- **Rationale:** Avoids exposing credentials to the client, avoids vendor SDK bloat, stays completely free on Resend's free tier, and fails gracefully with direct email/WhatsApp fallback instructions if credentials are not yet configured in production.

## ADR-005: Local File-Based Structured Content Layer (`src/data/`)
- **Decision:** Store services, portfolio projects, FAQs, testimonials, about content, and legal content as strongly-typed TypeScript modules in `src/data/`.
- **Rationale:** Zero database or CMS hosting cost, instant static generation, compile-time type safety, and straightforward editing for future developers or the business owner (documented in `README.md`).

## ADR-006: Architectural Editorial SVG Plates for Sample Portfolio Frameworks
- **Decision:** Because genuine portfolio imagery has not yet been supplied, `PortfolioArtwork.tsx` supports real `next/image` assets when `coverImage` is provided and otherwise renders bespoke, minimalist architectural editorial plates built with the brand's CSS colour tokens (`var(--color-*)`) and typography.
- **Rationale:** Delivers a refined, studio-grade visual experience during review without using misleading stock photos or broken image boxes, and seamlessly switches to real photography the moment `coverImage` is populated.
