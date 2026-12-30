# SOFIYYAH CONCEPT — Architecture & Implementation Plan

## 1. Application Architecture

We will build a clean, modular **Next.js (App Router)** application in strict **TypeScript**, defaulting to **React Server Components** and isolating client interactivity into small, focused `"use client"` leaf components.

### Directory Structure

```text
src/
├── app/
│   ├── layout.tsx                   # Root layout, fonts (Cormorant Garamond, Manrope), metadata, JSON-LD
│   ├── globals.css                  # Brand colour tokens, Tailwind v4 @theme, typography & reduced-motion rules
│   ├── sitemap.ts                   # Dynamic XML sitemap (including portfolio case studies)
│   ├── robots.ts                    # Robots configuration
│   ├── icon.tsx                     # Editorial brand monogram favicon
│   ├── not-found.tsx                # Branded 404 page
│   ├── api/
│   │   ├── enquiry/route.ts         # Validated contact enquiry handler (Zod + honeypot + rate limit + Resend)
│   │   └── consultation/route.ts    # Validated consultation request handler
│   ├── page.tsx                     # Home
│   ├── about/page.tsx               # About Us
│   ├── services/page.tsx            # Services
│   ├── portfolio/
│   │   ├── page.tsx                 # Portfolio index with category filter
│   │   └── [slug]/page.tsx          # Detailed case study page
│   ├── testimonials/page.tsx        # Testimonials & Social Proof
│   ├── faqs/page.tsx                # FAQs
│   ├── contact/page.tsx             # Contact Us & Enquiry Form
│   ├── consultation/page.tsx        # Hybrid Consultation Booking
│   ├── privacy-policy/page.tsx      # Privacy Policy
│   └── terms-of-service/page.tsx    # Terms of Service
├── components/
│   ├── layout/
│   │   ├── Container.tsx            # Responsive architectural container
│   │   ├── SiteHeader.tsx           # Sticky editorial header
│   │   ├── MobileNav.tsx            # Accessible mobile navigation drawer (client)
│   │   └── SiteFooter.tsx           # Premium hybrid editorial footer
│   ├── ui/
│   │   ├── Button.tsx               # Primary, Secondary, Ghost button / LinkButton
│   │   ├── SectionHeading.tsx       # Indexed eyebrow + Cormorant heading + lead
│   │   ├── EditorialBadge.tsx       # Understated status/sample pill
│   │   ├── Accordion.tsx            # Accessible interactive FAQ accordion (client)
│   │   └── FormField.tsx            # Accessible Input, Textarea, Select wrappers
│   ├── portfolio/
│   │   ├── PortfolioArtwork.tsx     # Renders real Next/Image OR editorial architectural SVG plate for sample frameworks
│   │   ├── PortfolioCard.tsx        # Editorial project showcase card
│   │   └── PortfolioExplorer.tsx    # Category filter tabs + View All + asymmetric grid (client)
│   ├── forms/
│   │   ├── EnquiryForm.tsx          # Contact enquiry form with validation & states (client)
│   │   └── ConsultationForm.tsx     # Consultation request form (client)
│   └── sections/
│       ├── HeroSection.tsx          # Homepage asymmetric editorial hero
│       ├── PositioningSection.tsx   # Agency positioning statement
│       ├── ServicesPreview.tsx      # Numbered editorial services index
│       ├── SelectedWorkSection.tsx  # Homepage curated work showcase
│       ├── ProcessEthosSection.tsx  # Charcoal strategic philosophy & engagement rhythm
│       ├── TestimonialsSection.tsx  # Reusable testimonials / honest empty-state band
│       └── ConversionBand.tsx       # Editorial CTA + WhatsApp/Email band
├── config/
│   └── site.ts                      # Brand constants, contact info, WhatsApp helper, social links, site URL
├── data/
│   ├── navigation.ts                # Header & footer navigation links
│   ├── services.ts                  # The 5 actual services (strictly excluding logo design)
│   ├── portfolio.ts                 # 5 required categories + structured sample showcase frameworks
│   ├── about.ts                     # Agency philosophy, positioning + clearly marked founder placeholders
│   ├── testimonials.ts              # Typed empty arrays ready for genuine reviews, screenshots, logos, results
│   ├── faqs.ts                      # Organised FAQ items grounded in actual business rules
│   └── legal.ts                     # Accurate Privacy Policy & Terms of Service sections
├── lib/
│   ├── validation/
│   │   └── forms.ts                 # Shared Zod schemas for Enquiry & Consultation forms
│   ├── server/
│   │   ├── rate-limit.ts            # Lightweight in-memory IP rate limiter
│   │   └── email.ts                 # Resend HTTP email transport + safe dev/prod fallback
│   ├── seo/
│   │   ├── metadata.ts              # Helper to generate consistent page metadata & Open Graph tags
│   │   └── structured-data.ts       # Accurate Organization / ProfessionalService JSON-LD
│   └── utils/
│       ├── cn.ts                    # Classname merge helper
│       └── portfolio.ts             # Pure portfolio filtering & lookup helpers (unit tested)
└── types/
    └── content.ts                   # Strict TypeScript interfaces for Services, Portfolio, Testimonials, FAQs
```

---

## 2. Implementation Milestones & Feature Sequence

1. **Milestone 1 (Phase 4):** Initialize Next.js 15+, React 19, TypeScript strict, Tailwind CSS v4, ESLint, Vitest + Testing Library, Zod, Lucide React. Verify clean build.
2. **Milestone 2 (Phase 5):** Implement `globals.css` design tokens, `Cormorant Garamond` & `Manrope` fonts, `Container`, `Button`, `SectionHeading`, `EditorialBadge`, `FormField`, `SiteHeader`, `MobileNav`, `SiteFooter`, and `not-found.tsx`.
3. **Milestone 3 (Phase 6A):** Implement data layer (`site.ts`, `navigation.ts`, `services.ts`, `portfolio.ts`, `about.ts`, `testimonials.ts`, `faqs.ts`, `legal.ts`) and Homepage (`/`).
4. **Milestone 4 (Phase 6B):** Implement `/services` and `/portfolio` (filterable grid + `View All` + empty state) and `/portfolio/[slug]` (detailed case study monograph).
5. **Milestone 5 (Phase 6C):** Implement `/about`, `/testimonials`, and `/faqs` (accessible accordion).
6. **Milestone 6 (Phase 6D):** Implement `/contact`, `/consultation`, shared Zod validation, rate-limited `/api/enquiry` and `/api/consultation` routes, and Resend email integration.
7. **Milestone 7 (Phase 6E):** Implement `/privacy-policy`, `/terms-of-service`, `sitemap.ts`, `robots.ts`, `icon.tsx`, and JSON-LD structured data.
8. **Milestone 8 (Phase 7 & 8):** Write unit & integration tests (portfolio filtering, form validation, API route handlers, business-rule guard verifying no logo design service is listed), run lint/typecheck/build, inspect live app in browser across desktop/tablet/mobile viewports, refine, and complete handover docs.

---

## 3. Testing Strategy

- **Type Safety:** `pnpm typecheck` (`tsc --noEmit` with strict mode enabled).
- **Linting:** `pnpm lint` (`eslint`).
- **Automated Unit & Component Tests (`pnpm test` via Vitest):**
  - Portfolio filtering (`View All`, all 5 categories, unknown category fallback, slug lookup).
  - Business restriction assertions (verifying `services.ts` has the exact 5 services and never advertises logo design).
  - Zod form validation (valid payloads, missing required fields, invalid email, honeypot spam detection).
  - Rate limiter utility behavior.
- **Production Build:** `pnpm build` (verifies static generation of all routes including `/portfolio/[slug]`, metadata, sitemap, and zero bundler errors).
- **Browser Visual & Interactive QA:** Start the server and inspect desktop, tablet, and mobile layouts, navigation drawer, portfolio filters, case study pages, FAQ accordions, and enquiry/consultation form interactions in the browser.
