# SOFIYYAH CONCEPT — Product & Strategic Decisions

This document records the key product, content, and UX decisions made for SOFIYYAH CONCEPT and explains why each decision aligns with the business brief.

---

## 1. Strategic Agency Positioning vs. Freelance Portfolio

- **Decision:** Frame every page around strategic business outcomes—brand clarity, market visibility, audience resonance, and cohesive visual communication—using first-person plural agency voice ("We", "SOFIYYAH CONCEPT") while still giving the founder, Sofiyyah, a dedicated editorial presence on `/about`.
- **Rationale:** The brief explicitly states: *"Do not treat this as a generic graphic designer portfolio. Understand the distinction between an independent designer's portfolio and a strategic creative agency's digital presence."*

## 2. Explicit Scope Clarity on Brand Identity Support (No Logo Design)

- **Decision:** Present **Brand Identity Support** accurately as visual system refinement, brand collateral, typography & colour application, presentation decks, stationery/digital touchpoints, and brand consistency guidelines—and proactively clarify (in a refined, helpful tone on `/services` and `/faqs`) that SOFIYYAH CONCEPT does not offer logo design or logo creation, and works best with brands that already have a logo or want to strengthen their wider visual communication system.
- **Rationale:** Prevents unqualified logo-design leads, builds immediate professional trust, and strictly obeys the brief's critical business restriction.

## 3. Content Integrity Strategy for Unsupplied Assets

- **Decision:**
  - **Portfolio:** Ship 5 thoughtfully structured **Sample Showcase Frameworks** (one per required category) marked with `isSample: true`, rendered with a clean, understated `"Showcase Framework — Sample"` editorial label and custom architectural typographic/geometric SVG artwork plates (using brand palette tokens only). Never invent fake client names, fake testimonials, or fake metrics.
  - **Testimonials:** Keep `src/data/testimonials.ts` structured for written quotes, feedback screenshots, client logos, and verifiable results, with `testimonials = []` initially. The `/testimonials` page renders an honest, refined empty state explaining that genuine client reviews are added only with permission, paired with our engagement standards and direct enquiry CTAs.
  - **About Page:** Write authentic agency positioning, creative philosophy, and vision grounded in the PDF, while clearly marking Founder Biography, Founder Portrait, and Brand Journey slots as owner-editable placeholders (`[To be completed by Sofiyyah]`).
- **Rationale:** Satisfies both halves of the brief: the website is visually complete, inspectable, and fully functional today, while maintaining 100% honesty and zero fabricated claims.

## 4. Enquiry & Consultation Submission Architecture

- **Decision:** Build real Next.js App Router API endpoints (`/api/enquiry` and `/api/consultation`) validated with `zod`, protected with a hidden honeypot field and in-memory IP rate limiting, and wired to **Resend** (free tier: 3,000 emails/month, zero credit card required) via standard `fetch` (no extra SDK bloat) when `RESEND_API_KEY` is configured.
  - If `RESEND_API_KEY` is not yet configured in local/preview environments, the API validates the payload, logs a structured server-side record in development, and returns a clear, honest status response (never silently faking email delivery in production—in production without email credentials, it returns a helpful fallback prompting direct email/WhatsApp so no lead is ever lost!).
- **Rationale:** Free/affordable, zero vendor lock-in, zero secrets on the client, and guarantees zero silently dropped client leads.

## 5. Hybrid Consultation Flow (No Calendar Dependency)

- **Decision:** On `/consultation`, present two equally clear paths:
  1. **Request a Consultation (Form):** Collects name, email, business/brand, service focus, preferred communication channel (Email / WhatsApp / Video Call), preferred timeframe notes, and project summary. Upon submission, explicitly states that the request has been received and that SOFIYYAH CONCEPT will review and reply to confirm a suitable time.
  2. **Book Directly via WhatsApp:** Opens `https://wa.me/2348127967363` with a pre-filled, editable consultation message.
- **Rationale:** Matches the brief's exact hybrid requirement while keeping online calendar booking deferred.

## 6. Navigation & Conversion Funnel

- **Decision:** Keep top-level navigation to 6 core links (`Work`, `Services`, `About`, `Testimonials`, `FAQs`, `Contact`) plus one primary CTA (`Book a Consultation`). Place legal pages (`Privacy Policy`, `Terms of Service`) in the footer.
- **Rationale:** Clean, scannable header that prevents visual crowding on laptop viewports while keeping every required page 1 click away.
