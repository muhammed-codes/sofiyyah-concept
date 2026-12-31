# SOFIYYAH CONCEPT — Requirements Specification

**Source of Truth:** `Sofiyyah Concept.pdf` (13 pages, "By_Sofiyyah")
**Project:** Custom-coded creative agency portfolio website for SOFIYYAH CONCEPT
**Tagline:** *"Where Creativity Meets Strategy."*

---

## 1. Business Overview & Positioning

SOFIYYAH CONCEPT is a strategic creative agency helping businesses build distinctive brand identities, improve visibility, and communicate strategically through purposeful creative solutions.

### Brand Personality
- Sophisticated and premium
- Modern and innovative
- Professional and trustworthy

### Brand Voice
- Balanced, sophisticated, warm, confident, and strategic.
- Must position SOFIYYAH CONCEPT as a strategic creative agency, **not** an independent freelance graphic designer portfolio.

### Target Audience
1. Startups and entrepreneurs
2. Small and medium-sized businesses (SMBs)
3. Personal brands and content creators
4. Non-profit organisations and communities

### Website Objectives
1. Attract new clients
2. Showcase the portfolio
3. Build brand credibility
4. Generate more sales / client enquiries

---

## 2. Critical Business Restrictions

1. **NO LOGO DESIGN OR LOGO CREATION (MANDATORY):**
   - SOFIYYAH CONCEPT **does not offer logo design or logo creation**.
   - Never advertise logo design as a service anywhere on the site (copy, metadata, FAQs, services, case studies, structured data).
   - Descriptions of **Brand Identity Support** must accurately communicate the actual scope (e.g., visual system extensions, colour & typography guidelines, brand collateral, visual consistency frameworks, brand direction—explicitly excluding logo creation).
2. **NO FABRICATED CONTENT (MANDATORY):**
   - Never invent completed client work, client names, testimonials, founder biography/personal history, social media URLs, physical addresses, pricing, delivery timelines, guarantees, or verified project metrics.
   - Where genuine assets or business details are not yet supplied, use clearly labelled replaceable content structures/placeholders or elegant empty states, and document all missing items in `docs/ASSETS-REQUIRED.md`.
3. **NO PREMATURE LAUNCH DECISIONS:**
   - Domain registration, hosting selection, and final launch arrangements are deferred.
   - Online calendar booking (e.g., Calendly/Cal.com) is deferred and must not be introduced as a required dependency.

---

## 3. Functional Requirements

### 3.1 Required Pages (Information Architecture)
1. **Home (`/`)**
   - Required hero headline: `"Where Creativity Meets Strategy."`
   - Required supporting message: `"We help businesses build distinctive brand identities, strengthen their visibility and communicate their value through purposeful creative solutions."`
   - Required Primary CTA: `"Explore Our Work"` (links to `/portfolio`)
   - Required Secondary CTA: `"Get Started"` (links to `/contact` or `/consultation`)
   - Must introduce the agency, communicate positioning, highlight the five services, showcase selected portfolio work, establish credibility, and guide visitors toward enquiries.
2. **About Us (`/about`)**
   - Agency introduction
   - Founder biography (structured placeholder clearly marked for owner input; do not invent history)
   - Founder portrait (styled placeholder frame ready for genuine portrait)
   - Brand journey (structured framework / placeholder)
   - Creative philosophy
   - Vision and positioning
3. **Services (`/services`)**
   - Present the **five actual services**:
     1. Brand Identity Support (explicitly excluding logo design/creation)
     2. Marketing & Advertising Designs
     3. Social Media Design
     4. Content Creation
     5. Creative Consultation
   - For each service, communicate: what it involves, the problem it addresses, the value it provides, who it is appropriate for, and the potential outcome.
4. **Portfolio / Our Work (`/portfolio` & `/portfolio/[slug]`)**
   - Hybrid presentation combining:
     - Editorial project grid
     - Detailed case studies for selected projects (`/portfolio/[slug]`)
     - Portfolio category filters
     - `View All` functionality
   - Required categories:
     1. `Brand Identity & Branding`
     2. `Marketing & Advertising Designs`
     3. `Social Media Designs`
     4. `Campaigns & Creative Projects`
     5. `Creative Direction & Strategy`
   - Structured project content model: title, slug, category, short description, client/brand (where approved), imagery, creative scope, challenge, creative approach, deliverables, results (when verified), and an explicit `isSample` / placeholder flag so sample entries are never misrepresented as completed client work.
   - Handle empty category states gracefully.
5. **Testimonials (`/testimonials`)**
   - Support written testimonials, client feedback screenshots, client logos (with permission), and verifiable project results.
   - Because genuine testimonials have not yet been supplied, display an honest, refined empty/onboarding state inviting prospective clients to explore the work or start a project, while keeping the full data-driven rendering system ready to display genuine testimonials as soon as they are added to `src/data/testimonials.ts`.
6. **FAQs (`/faqs`)**
   - Organised, accessible interactive accordion experience.
   - Cover: services & scope (including the clear note that logo design is not offered), how engagements work, enquiry & consultation process, project expectations, and service limitations.
   - Do not invent pricing, turnaround timelines, refund policies, or guarantees.
7. **Contact Us (`/contact`)**
   - Direct WhatsApp contact (`+2348127967363`, formatted `https://wa.me/2348127967363`)
   - Clickable business email (`sofiyyahfashola@gmail.com`)
   - Professional enquiry form with server-side & client-side validation, spam protection (honeypot + rate limiting), loading/success/error states, and real server-side submission handling (Resend/SMTP email delivery when configured, with clear setup documentation and safe error handling if unconfigured).
   - Fields: Name (required), Email (required), Business/Brand Name (optional), Service of Interest (required), Project Description (required), Budget Range (optional), Additional Information (optional).
   - Social media links section (configured cleanly with pending-URL handling so no fake URLs are published).
8. **Book a Consultation (`/consultation`)**
   - Hybrid booking experience:
     - Form-based consultation request (captures preferred contact method, preferred timeframe/availability notes, service focus, project goals).
     - Direct WhatsApp booking option with pre-filled contextual message.
   - Clearly communicate what happens *after* submission (i.e., it is a **request**, not an instant confirmation; the agency reviews and responds to confirm timing).
   - Online calendar booking is explicitly deferred.
9. **Legal Pages (`/privacy-policy`, `/terms-of-service`)**
   - Accurately reflect actual website functionality: enquiry & consultation form data handling, WhatsApp/email communication channels, privacy-friendly analytics (optional/configurable), third-party email transport, data retention, and user rights.
   - Explicitly flag legal details requiring business-owner confirmation (e.g., registered business address, governing jurisdiction confirmation, exact data retention period).

### 3.2 Global Chrome
- **Navigation:** Clear, refined, responsive header with desktop navigation, mobile drawer/menu, active route indicators, and a prominent conversion CTA (`Book a Consultation` / `Get Started`).
- **Footer:** Premium hybrid editorial footer featuring prominent `SOFIYYAH CONCEPT` brand signature, organised navigation, services list, contact information (WhatsApp + email), social media links (when configured), legal links, and copyright notice.

---

## 4. Design Requirements

### 4.1 Brand Colour Palette (Modern Editorial)
**Primary Palette:**
- Charcoal: `#252525` (Primary)
- Burnt Terracotta: `#B66B4E` (Accent)
- Soft Bone: `#F2EDE5` (Main background)
- Warm Taupe: `#A9A49B` (Supporting)

**Extended Palette:**
- Deep Charcoal: `#3A3A38`
- Deep Terracotta: `#8F4A36` (Mandatory for accessible button backgrounds with white text)
- Warm Sand: `#E7DED2`
- Pure White: `#FFFFFF`

**Suggested Proportions:**
- ~55% Soft Bone
- ~30% Charcoal
- ~10% Burnt Terracotta
- ~5% Warm Taupe

**Engineering Rule:** Never hardcode colour hex/rgb values in components. All colours must be exposed via semantic CSS custom properties and Tailwind theme tokens.

### 4.2 Typography
- **Cormorant Garamond:** Headings, editorial statements, and large titles.
- **Manrope:** Navigation, body paragraphs, buttons, labels, and UI elements.

### 4.3 Visual Direction
- Modern, editorial, premium, minimalist, sophisticated.
- Prioritise strong visual hierarchy, generous negative space, balanced composition, controlled asymmetry, intentional colour usage, purposeful animations, and distinctive portfolio presentation.
- Avoid generic AI SaaS templates, centred gradient heroes, glassmorphism, repetitive 3-column card grids, excessive shadows, floating badges, tiny text, and clutter.

---

## 5. Technical, SEO, Accessibility & Performance Requirements

- **Stack:** Next.js (App Router), TypeScript (strict mode), Tailwind CSS, React Server Components by default (`"use client"` only where interactivity is needed), `pnpm` package management.
- **SEO:** Search-friendly titles & meta descriptions per page, Open Graph & Twitter metadata, canonical URLs (configurable via `NEXT_PUBLIC_SITE_URL`), semantic heading hierarchy, `sitemap.ts`, `robots.ts`, accurate JSON-LD `Organization` / `ProfessionalService` structured data (no invented address or ratings), descriptive alt text.
- **Accessibility:** WCAG AA contrast (including Deep Terracotta `#8F4A36` + `#FFFFFF` for buttons, ≥ 5.5:1 ratio), keyboard navigation, visible focus states, semantic landmarks, skip-to-content link, accessible forms & accordions, `prefers-reduced-motion` support.
- **Performance:** Optimised `next/font` loading for Cormorant Garamond & Manrope, `next/image` optimisation, minimal client JS bundle, zero layout shift.
- **Security:** Server-side input validation (Zod), honeypot + in-memory rate limiting on form endpoints, no secrets in client code, safe `rel="noopener noreferrer"` on external links.

---

## 6. Contradictions, Ambiguities & Deferred Items

| Item | Status / Ambiguity | Resolution |
|---|---|---|
| Portfolio projects & imagery | Not supplied in workspace or PDF | Build full editorial grid + case study architecture with clearly labelled **Sample Framework Entries** (`isSample: true`, visually badged as illustrative studio showcase templates) so the system can be inspected and immediately populated by replacing entries in `src/data/portfolio.ts`. |
| Founder biography, portrait & brand journey | Not supplied in PDF (PDF only notes "By_Sofiyyah") | Build editorial About layout with clearly marked placeholder slots and document required copy/photography in `docs/ASSETS-REQUIRED.md`. |
| Testimonials, client logos & metrics | Not supplied | Implement data-driven components + refined empty state; never fabricate social proof. |
| Social media URLs | Not supplied in PDF | Centralise social links in `src/config/site.ts` with empty/optional URLs; render links automatically once populated, and show an unobtrusive note or omit dead `#` links. |
| Domain & Hosting | Explicitly deferred | Use `NEXT_PUBLIC_SITE_URL` env var with safe localhost fallback; keep deployment-agnostic. |
| Online calendar booking | Explicitly deferred | Implement form-based consultation request + direct WhatsApp booking only. |
| Legal entity & jurisdiction details | Nigerian WhatsApp number (`+234`) implies Nigeria, but exact legal entity name, registered address, and NDPA/jurisdiction confirmation are not stated | Draft accurate, transparent Privacy Policy and Terms of Service reflecting actual site behaviour, with clear `[Owner Confirmation Required]` notices for legal entity/jurisdiction specifics. |

---

## 7. Acceptance Criteria

- [ ] All 10 routes implemented (`/`, `/about`, `/services`, `/portfolio`, `/portfolio/[slug]`, `/testimonials`, `/faqs`, `/contact`, `/consultation`, `/privacy-policy`, `/terms-of-service`).
- [ ] All 5 actual services presented accurately; zero mentions of logo design as an offered service.
- [ ] Portfolio category filtering (`View All` + 5 required categories) and case study pages work end-to-end.
- [ ] Contact enquiry form and Consultation request form validate inputs, handle loading/success/error states, protect against spam, and connect to a real server API route.
- [ ] Direct WhatsApp (`+2348127967363`) and email (`sofiyyahfashola@gmail.com`) actions work across Contact, Consultation, and Footer.
- [ ] Testimonials page gracefully handles empty genuine state while supporting written quotes, screenshots, logos, and results.
- [ ] Strict TypeScript (`tsc --noEmit`), ESLint, unit tests, and production `next build` all pass with zero errors.
- [ ] Verified visually across desktop, tablet, and mobile viewports in a real browser.
