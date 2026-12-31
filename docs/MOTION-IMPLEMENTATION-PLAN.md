# SOFIYYAH CONCEPT — Motion Implementation Plan

## 1. Existing Animation Audit

Inspecting the current codebase (`package.json`, `src/app/globals.css`, components):
- **Dependencies:** `next`, `react`, `react-dom`, `lucide-react`, `zod`. Zero animation libraries installed.
- **Existing Motion:**
  - `scroll-behavior: smooth` and global `@media (prefers-reduced-motion: reduce)` rule in `src/app/globals.css`.
  - Basic Tailwind `transition-colors` on buttons, nav links, and footer links.
  - Subtle `group-hover:scale-[1.025]` on `PortfolioArtwork` images and `opacity-0 → opacity-100` crossfade on `PortfolioCarousel`.
  - Rotate chevron on `EditorialSelect`.
- **Gaps Identified:**
  - No unified motion tokens (durations/easings scattered inline).
  - Hero and section transitions lack cohesive editorial choreography.
  - FAQ `Accordion` toggles `hidden` abruptly without smooth height/opacity feedback.
  - `NavLinks` active indicator and footer links lack refined underline motion.
  - `PortfolioCard`, `ServicesPreview`, `PositioningSection`, and `ProcessEthosSection` have no subtle entrance rhythm.

---

## 2. Research References & Principles Extracted

| Reference | Principle Applied |
|---|---|
| **Awwwards / Godly Editorial Agencies** | Weighted deceleration (`cubic-bezier(0.16, 1, 0.3, 1)`), tight stagger (`50–80ms`), zero elastic bounce. |
| **Pentagram / Monograph Portfolios** | Content-first stillness — portfolio imagery takes center stage without busy parallax or floating decorations. |
| **COLLINS / Bakken & Bæck** | Micro-interaction precision on navigation links, arrows, and index rows (`180–280ms`), hairline dividers drawing smoothly across grid lines. |

---

## 3. Page-by-Page & Component Animation Decisions

| Route / Component | Animation | Trigger | Duration / Easing | Purpose | Mobile / Reduced Motion |
|---|---|---|---|---|---|
| **Header & `NavLinks`** | Animated `.editorial-underline` hairline on hover & active state | Hover / Active | `180ms` / `--ease-micro` | Tactile nav feedback without clutter | Static highlight on touch; instant under reduced motion |
| **MobileNav Drawer** | Subtle backdrop fade + panel entrance | Open state | `260ms` / `--ease-editorial` | Smooth spatial transition | Instant under reduced motion |
| **Homepage Hero** | Pure CSS `.hero-enter` subtle settle (opacity + `12px` lift), staggered across eyebrow, headline, copy, CTAs, dossier | Mount (CSS paint) | `560ms` / `--ease-editorial` (`60ms` steps) | Immediate editorial arrival; never blocks readability | Distance reduced on mobile; static under reduced motion |
| **Positioning (`01`)** | `<Reveal>` heading + staggered 3 pillars + `<HairlineRule>` | Scroll (`once`) | `580ms` / `--ease-editorial` | Guides reader eye through brand pillars | Reduced travel; instant under reduced motion |
| **Services Index (`02`)** | Subtle arrow slide + row hover tint + `<Reveal>` staggered rows | Scroll / Hover | `580ms` enter, `180ms` hover | Reinforces index scanability | Touch-safe tap highlight |
| **Selected Work (`03`)** | `<ImageReveal>` on featured cards with staggered offset | Scroll (`once`) | `720ms` / `--ease-editorial` | Gives portfolio art gallery-like entrance | Instant settle on reduced motion |
| **Process Ethos (`04`)** | Sequential `<Reveal>` on 4 numbered steps on Charcoal band | Scroll (`once`) | `580ms` / `--ease-editorial` | Mirrors step-by-step workflow narrative | Reduced travel |
| **Testimonials (`05`)** | Subtle `<Reveal>` on quote cards & feedback screenshots (no auto-carousel) | Scroll (`once`) | `580ms` / `--ease-editorial` | Keeps focus on genuine client words | Static under reduced motion |
| **Conversion Band** | Gentle `<Reveal>` on CTA lockup | Scroll (`once`) | `580ms` / `--ease-editorial` | Quiet final punctuation before footer | Static under reduced motion |
| **Portfolio Grid & Case Studies** | `<ImageReveal>` on first cards, smooth `PortfolioCarousel` crossfade, subtle hover arrow & scale | Scroll / Click / Hover | `280ms–720ms` | Lets client work breathe without distortion | Instant on reduced motion |
| **About & Services Pages** | `<Reveal>` on portrait, philosophy principles, and service matrix headers | Scroll (`once`) | `580ms` / `--ease-editorial` | Reinforces storytelling pace | Reduced travel |
| **FAQs `Accordion`** | Smooth CSS `grid-template-rows: 0fr → 1fr` transition + opacity fade + icon rotate | Click | `280ms` / `--ease-micro` | Responsive, jitter-free expand/collapse | Instant toggle under reduced motion |
| **Contact & Consultation Forms** | Subtle `.editorial-dropdown` enter animation on `EditorialSelect`, clean focus border transitions, **no** distracting form entrance animations | Focus / Open / Submit | `180ms` / `--ease-micro` | Prioritizes usability & speed | Zero blocking motion |
| **Legal Pages** | **Static presentation** | None | — | Maximum reading clarity | Always static |

---

## 4. Architecture

```text
src/
├── styles/
│   └── motion.css                 # Tokens, keyframes, hairline/underline utilities, reduced-motion overrides
├── lib/
│   └── motion/
│       └── motion-config.ts       # Shared duration/easing/observer constants
├── hooks/
│   └── use-in-view.ts             # Clean once-only IntersectionObserver hook with fallback
└── components/
    └── motion/
        ├── reveal.tsx             # Editorial content reveal wrapper
        ├── image-reveal.tsx       # Portfolio/portrait frame reveal
        └── hairline-rule.tsx      # Architectural hairline draw accent
```

---

## 5. Milestones & Commit Sequence

1. `docs: add motion design system and implementation plan`
2. `feat: add reusable motion tokens, hooks, and primitives`
3. `feat: refine navigation, carousel, and accordion motion`
4. `feat: apply editorial motion across homepage, portfolio, and inner pages`
5. `test: verify motion config, lint, build, and visual QA`
