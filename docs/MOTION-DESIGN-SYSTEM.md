# SOFIYYAH CONCEPT — Motion Design System

## 1. Motion Philosophy

SOFIYYAH CONCEPT is a **modern editorial creative agency** (*"Where Creativity Meets Strategy"*). Our motion language mirrors **turning the heavy uncoated pages of a curated print monograph** — never a gaming interface, SaaS hype deck, or experimental playground.

### Core Personality
- **Weighted & Settled:** Elements accelerate cleanly and spend most of their duration decelerating into a calm, confident rest. Zero bounce, zero overshoot, zero rubbery springs.
- **Editorial Restraint:** Motion clarifies hierarchy, rewards attention, and signals interactivity. It never delays access to content or competes with the portfolio work.
- **Content-First:** Above-the-fold hero copy and brand identity are **immediately readable** — subtle settling only, never hidden behind JS load gates.

### Explicitly Avoided Anti-Patterns
- Animating every paragraph or list item on scroll.
- Repetitive identical upward slides on every block.
- Bouncy/elastic `cubic-bezier` overshoots.
- Artificial cursor followers, magnetic buttons, or text scrambling.
- Heavy scroll-jacking libraries or continuous background motion.
- Excessive image zooming that crops or distorts client work.
- Blocking route transitions that break browser history or scroll restoration.

---

## 2. Technology Selection

**Selected Stack: CSS Custom Properties + GPU-composited Keyframes/Transitions + Native `IntersectionObserver`**

| Option Evaluated | Verdict | Rationale |
|---|---|---|
| **CSS + Native `IntersectionObserver`** | **Selected** | Zero added dependencies (respects repo policy), ~1 KB runtime overhead, full React Server Component compatibility, native GPU-composited `transform`/`opacity`/`clip-path`, flawless `prefers-reduced-motion` handling. |
| **Framer Motion / Motion** | Rejected | ~35–45 KB gzipped client JS overhead, requires extra `"use client"` boundaries, unnecessary when we deliberately avoid spring physics and layout morphing. |
| **GSAP + ScrollTrigger** | Rejected | Heavy runtime and licensing considerations; overkill for disciplined editorial motion without scroll-jacking. |
| **AOS** | Rejected | Template-y defaults, DOM mutation quirks with Next.js App Router hydration. |

---

## 3. Motion Tokens (`src/styles/motion.css`)

All tokens live in `src/styles/motion.css` (imported into `src/app/globals.css`) and are mirrored in `src/lib/motion/motion-config.ts` for TypeScript consumers.

### Easing Curves
| Token | Value | Use Case |
|---|---|---|
| `--ease-editorial` | `cubic-bezier(0.16, 1, 0.3, 1)` | Primary editorial deceleration for entrances, reveals, hairline rules, and drawers. |
| `--ease-micro` | `cubic-bezier(0.25, 1, 0.5, 1)` | Crisp interactive hover/focus states (links, buttons, arrows, dropdowns). |
| `--ease-exit` | `cubic-bezier(0.4, 0, 1, 1)` | Quick, quiet exits where applicable. |

### Duration Scale
| Token | Value | Use Case |
|---|---|---|
| `--duration-micro` | `180ms` | Underlines, icon shifts, color changes, form focus rings. |
| `--duration-ui` | `280ms` | Accordion height reveal, dropdown open, filter state toggle. |
| `--duration-reveal` | `580ms` | Below-the-fold editorial content settles and subtle text entrances. |
| `--duration-media` | `720ms` | Portfolio artwork frame reveals and hero subtle settle. |

### Distance & Stagger Scale
| Token | Value | Use Case |
|---|---|---|
| `--motion-distance-sm` | `10px` | Compact UI elements, eyebrows, metadata lines. |
| `--motion-distance-md` | `18px` | Section headings, cards, editorial columns. |
| `--motion-stagger` | `70ms` | Stagger interval between sibling items (capped at 4–5 steps to avoid sluggishness). |

---

## 4. Component Primitives (`src/components/motion/`)

1. **`<Reveal>`** (`reveal.tsx`) — Lightweight `IntersectionObserver` wrapper that settles content once into view (`once: true`, `threshold: 0.12`). Uses `transform` + `opacity` only. Supports `variant`: `"fade-up"` (default), `"fade"`, `"slide-in"`, and optional `delay` (ms).
2. **`<ImageReveal>`** (`image-reveal.tsx`) — Editorial frame reveal for photography and portfolio artwork combining a subtle vertical settle and soft `opacity` fade (`--duration-media`). Never crops or distorts client designs.
3. **`<HairlineRule>`** (`hairline-rule.tsx`) — Architectural `1px` rule that draws cleanly from left to right (`scaleX(0 → 1)`) using `transform-origin: left`.
4. **`<EditorialLink>` / CSS `.editorial-underline`** — Crisp animated bottom underline (`scaleX`) growing from left to right on hover/focus (`--duration-micro`, `--ease-micro`).
5. **CSS Hero Settle (`.hero-enter`)** — Pure CSS animation (runs immediately on paint, **no JS observer needed**), staggered subtly across eyebrow → headline → supporting copy → CTAs → dossier card.

---

## 5. Responsive & Reduced-Motion Behaviour

- **Mobile (`< 768px`):** Reduced vertical travel (`8px–12px`) via CSS media query overriding `--motion-distance-md` so mobile scrolling feels crisp and effortless. Tighter `rootMargin` (`0px 0px -24px 0px`) prevents elements from staying stuck off-screen on short viewports.
- **Reduced Motion (`prefers-reduced-motion: reduce`):**
  - All keyframes, transitions, and smooth scrolling collapse instantaneously.
  - All `<Reveal>` and `<ImageReveal>` elements render immediately at `opacity: 1` and `transform: none` so content is 100% accessible with zero motion discomfort.
