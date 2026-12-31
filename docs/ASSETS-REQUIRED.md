# SOFIYYAH CONCEPT — Required Assets & Business Owner Inputs

This document tracks all genuine brand assets, business information, and legal confirmations not supplied in `Sofiyyah Concept.pdf`. Nothing listed here has been fabricated; the codebase provides clean, modular integration points so each item can be dropped in without rewriting components.

---

## 1. Brand & Visual Assets

| Asset | Target Path / Config | Notes |
|---|---|---|
| Official SOFIYYAH CONCEPT wordmark / brand mark (SVG/PNG) | `public/images/brand/` | Currently rendered using refined editorial Cormorant Garamond typography. |
| Favicon & Apple Touch Icon | `src/app/icon.tsx` / `public/images/brand/` | Replace generated editorial monogram with official mark if available. |
| Open Graph social sharing image (1200×630) | `public/images/brand/og-image.jpg` | Recommended for link previews on WhatsApp, LinkedIn, X, and Instagram. |
| Founder Portrait (high-resolution, portrait orientation 4:5) | `public/images/founder/sofiyyah-portrait.jpg` | Used on `/about` page. Currently shows a labelled editorial portrait frame. |

## 2. Portfolio Projects & Case Studies — ✅ POPULATED (10 Genuine Projects)

Ten genuine SOFIYYAH CONCEPT design works have been integrated into `src/data/portfolio.ts` and `public/images/portfolio/`. Additional projects can be added anytime following the same structure.

## 3. About Page Copy — ✅ POPULATED

Genuine brand origin story (*"How SOFIYYAH CONCEPT Began"*), motto, and official brand logo (`public/images/brand/sofiyyah-concept-logo.jpg`) have been integrated into `src/data/about.ts`.

Optional future addition:
- **Location / Base:** City/country if the agency wishes to display a studio base for local SEO.

## 4. Testimonials & Social Proof — ✅ POPULATED (4 Written Reviews + 4 Screenshots)

Four genuine written testimonials and four unedited feedback screenshots have been integrated into `src/data/testimonials.ts` and `public/images/testimonials/`.
Still optional to add when available:
- Client logos with written permission (`public/images/clients/`)
- Verifiable project results / metrics

## 5. Social Media & Online Profiles

Update `src/config/site.ts` (`socialLinks`) with official profile URLs:
- Instagram
- LinkedIn
- Behance / Dribbble (if applicable)
- X / Twitter / TikTok / Pinterest (if applicable)

## 6. Integrations & Environment Variables

Configure in `.env.local` (see `.env.example`):
- `NEXT_PUBLIC_SITE_URL` — Final production domain (deferred until domain registration).
- `RESEND_API_KEY` — Free-tier Resend API key for delivering enquiry & consultation emails to `sofiyyahfashola@gmail.com`.
- `ENQUIRY_FROM_EMAIL` — Verified sender address in Resend (e.g., `enquiries@yourdomain.com`).
- `ENQUIRY_TO_EMAIL` — Defaults to `sofiyyahfashola@gmail.com`.
- `NEXT_PUBLIC_PLAUSIBLE_DOMAIN` or `NEXT_PUBLIC_GA_ID` (optional) — Privacy-friendly analytics once domain is live.

## 7. Legal Policy Confirmations

Review `/privacy-policy` and `/terms-of-service` (`src/data/legal.ts`) to confirm:
- Registered legal business name & business registration details (if applicable)
- Governing jurisdiction (e.g., Federal Republic of Nigeria / NDPA 2023 compliance)
- Preferred enquiry data retention window
- Payment, revision, and intellectual property terms for client engagements
