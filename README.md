# SOFIYYAH CONCEPT — Creative Agency Website

> *Where Creativity Meets Strategy.*

Custom-coded, editorial creative agency website for **SOFIYYAH CONCEPT**, built with Next.js (App Router), strict TypeScript, and Tailwind CSS v4.

---

## 1. Tech Stack

- **Framework:** Next.js 15 (App Router, React Server Components by default)
- **Language:** TypeScript (strict mode)
- **Styling:** Tailwind CSS v4 with semantic CSS custom properties (`src/app/globals.css`)
- **Typography:** Cormorant Garamond (editorial display/headings) & Manrope (UI/body) via `next/font/google`
- **Validation:** Zod (`src/lib/validation/forms.ts`)
- **Icons:** Lucide React
- **Testing:** Vitest (`pnpm test`)
- **Package Manager:** `pnpm`

---

## 2. Getting Started

### Prerequisites
- Node.js 20+
- `pnpm` 9+

### Install & Run Locally

```bash
pnpm install
cp .env.example .env.local
pnpm dev
```

Open `http://localhost:3000`.

### Available Scripts

| Command | Description |
|---|---|
| `pnpm dev` | Start Next.js development server |
| `pnpm build` | Build production bundle and pre-render static/SSG routes |
| `pnpm start` | Start production server |
| `pnpm typecheck` | Run strict TypeScript type checks (`tsc --noEmit`) |
| `pnpm lint` | Run ESLint across the codebase |
| `pnpm test` | Run automated Vitest test suite |

---

## 3. Environment Variables

Copy `.env.example` to `.env.local` if you want to override defaults:

```env
# Public canonical URL (auto-detected on Vercel; set once custom domain is registered)
NEXT_PUBLIC_SITE_URL=http://localhost:3000

# Target inbox for live enquiry & consultation emails (free via FormSubmit by default)
ENQUIRY_TO_EMAIL=sofiyyahfashola@gmail.com

# Optional: Free Web3Forms access key (web3forms.com) if preferred over FormSubmit
WEB3FORMS_ACCESS_KEY=

# Optional privacy-friendly analytics (when domain is live)
NEXT_PUBLIC_PLAUSIBLE_DOMAIN=
```

> **Note:** Forms deliver directly to `sofiyyahfashola@gmail.com` for free via **FormSubmit** with zero API key or custom domain required. On the very first submission from the live URL, FormSubmit sends a one-time activation link to `sofiyyahfashola@gmail.com`—once clicked, all future submissions arrive directly in her inbox.

---

## 4. Content Management & Updates

All business content is separated into strongly-typed modules under `src/data/` and `src/config/`:

### Adding or Replacing Portfolio Projects
1. Add optimised project imagery under `public/images/portfolio/<project-slug>/`.
2. Open `src/data/portfolio.ts` and update or add entries in `PORTFOLIO_PROJECTS`.
3. Set `isSample: false` and set `coverImage: "/images/portfolio/<project-slug>/cover.jpg"`.
4. Only add `results` when metrics are verified and approved by the client.
5. Case study pages (`/portfolio/[slug]`) and `sitemap.xml` automatically update on build.

### Updating Founder Bio, Portrait & Brand Journey
1. Place the founder portrait (4:5 vertical recommended) at `public/images/founder/sofiyyah-portrait.jpg`.
2. Update `src/data/about.ts` (`portraitPath`, `biographyParagraphs`, `brandJourney`, and set `isBioPlaceholder: false` / `isPlaceholder: false`).

### Adding Genuine Testimonials & Social Proof
1. Update `src/data/testimonials.ts` with genuine, permissioned quotes (`WRITTEN_TESTIMONIALS`), feedback screenshots (`CLIENT_FEEDBACK_SCREENSHOTS`), client logos (`CLIENT_LOGOS`), or verifiable results (`VERIFIED_PROJECT_RESULTS`).
2. Both the Homepage band and `/testimonials` automatically switch from the integrity empty state to the full editorial showcase layout once any entry is added.

### Adding Official Social Media Links
1. Open `src/config/site.ts` and populate `url` values in `SOCIAL_LINKS`.
2. Links automatically appear in the Footer, Contact page, and JSON-LD `sameAs` structured data.

---

## 5. Project Documentation

Full engineering and design documentation lives in `docs/`:
- `docs/REQUIREMENTS.md` — Audited requirements and business restrictions
- `docs/DESIGN-RESEARCH.md` — Reference studios, visual direction, and anti-patterns avoided
- `docs/DESIGN-SYSTEM.md` — Colour tokens, typography scale, spacing, and accessibility
- `docs/PRODUCT-DECISIONS.md` — Product and content-integrity decisions
- `docs/IMPLEMENTATION-PLAN.md` — Route architecture and testing strategy
- `docs/TECHNICAL-DECISIONS.md` — Architecture Decision Records (ADRs)
- `docs/ASSETS-REQUIRED.md` — Checklist of brand assets & business-owner inputs needed before launch
- `docs/PROGRESS.md` — Engineering phase log
