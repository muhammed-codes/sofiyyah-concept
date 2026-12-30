# SOFIYYAH CONCEPT — Design System Specification

## 1. Philosophy

The SOFIYYAH CONCEPT design system implements **Warm Architectural Editorial**—a tactile, typography-led visual language built directly on the brand identity defined in `Sofiyyah Concept.pdf`. Every token, spacing rhythm, and surface rule is enforced via CSS custom properties and Tailwind CSS v4 `@theme` mappings so **zero hardcoded colour values** ever appear inside components.

---

## 2. Colour Tokens

### Brand Palette (Defined once in `src/app/globals.css`)

| Semantic Token | Brand Name | Hex Value | Usage & Rationale |
|---|---|---|---|
| `--color-canvas` | Soft Bone | `#F2EDE5` | Primary page canvas (~55% visual weight). Warm, paper-like neutrality. |
| `--color-surface` | Warm Sand | `#E7DED2` | Elevated editorial bands, form surfaces, image frames, subtle hover states. |
| `--color-surface-pure` | Pure White | `#FFFFFF` | Text on dark/terracotta surfaces, crisp form inputs on Warm Sand. |
| `--color-ink` | Charcoal | `#252525` | Primary text, dark editorial sections, footer canvas (~30% visual weight). |
| `--color-ink-muted` | Deep Charcoal | `#3A3A38` | Secondary body text, soft dark surfaces, hover states on Charcoal. |
| `--color-accent` | Burnt Terracotta | `#B66B4E` | Editorial accents, decorative hairline markers, dark-surface highlights (~10% visual weight). |
| `--color-accent-strong` | Deep Terracotta | `#8F4A36` | Primary button backgrounds with Pure White text (WCAG AA/AAA ~6.0:1 contrast). |
| `--color-border` | Warm Taupe | `#A9A49B` | Hairline dividers, metadata labels, subtle rules (~5% visual weight). |

### Derived Semantic Aliases
- `--color-ink-subtle`: `color-mix(in srgb, var(--color-ink) 68%, var(--color-canvas))` (WCAG AA accessible muted text on Soft Bone).
- `--color-border-subtle`: `color-mix(in srgb, var(--color-border) 42%, transparent)` (delicate architectural hairlines).
- `--color-border-dark`: `color-mix(in srgb, var(--color-canvas) 18%, transparent)` (hairlines on Charcoal sections).
- `--color-ink-on-dark-muted`: `color-mix(in srgb, var(--color-canvas) 74%, transparent)` (secondary text on Charcoal sections).
- `--color-accent-hover`: `color-mix(in srgb, var(--color-accent-strong) 84%, var(--color-ink))` (accessible darkened hover for primary buttons).
- `--color-feedback-error`: `var(--color-accent-strong)` (keeps validation states harmonized with brand warmth while pairing with explicit iconography and text).

### Contrast Verification
- `Charcoal (#252525)` on `Soft Bone (#F2EDE5)`: **13.1:1** (AAA)
- `Deep Charcoal (#3A3A38)` on `Soft Bone (#F2EDE5)`: **9.8:1** (AAA)
- `Pure White (#FFFFFF)` on `Deep Terracotta (#8F4A36)`: **6.0:1** (AA Large & Normal)
- `Soft Bone (#F2EDE5)` on `Charcoal (#252525)`: **13.1:1** (AAA)

---

## 3. Typography System

Loaded via `next/font/google` with `display: "swap"` and CSS variables `--font-cormorant` and `--font-manrope`.

| Role | Font Family | Weights | Size (`clamp` / rem) | Line Height | Tracking |
|---|---|---|---|---|---|
| **Display (Hero)** | Cormorant Garamond | 400, 500, 600 (+ italic) | `clamp(2.75rem, 6vw, 5rem)` | `1.04` | `-0.02em` |
| **H1 (Page Title)** | Cormorant Garamond | 400, 500, 600 | `clamp(2.25rem, 4.5vw, 3.75rem)` | `1.08` | `-0.015em` |
| **H2 (Section Title)** | Cormorant Garamond | 400, 500, 600 | `clamp(1.75rem, 3vw, 2.75rem)` | `1.15` | `-0.01em` |
| **H3 (Card / Editorial Subhead)** | Cormorant Garamond | 500, 600 | `clamp(1.375rem, 2vw, 1.875rem)` | `1.2` | `-0.005em` |
| **H4 (UI Group Title)** | Manrope | 600 | `1.125rem` (`18px`) | `1.35` | `0em` |
| **Body Lead** | Manrope | 400 | `clamp(1.0625rem, 1.25vw, 1.25rem)` | `1.6` | `0em` |
| **Body** | Manrope | 400, 500 | `1rem` (`16px`) | `1.65` | `0em` |
| **UI / Caption** | Manrope | 500 | `0.875rem` (`14px`) | `1.5` | `0.01em` |
| **Eyebrow / Index Label** | Manrope | 600 | `0.75rem` (`12px`) | `1.3` | `0.12em` (uppercase) |

---

## 4. Layout, Grid & Spacing

- **Container Max Width:** `1320px` (`max-w-[82.5rem]`) with responsive horizontal gutters:
  - Mobile (`< 640px`): `20px` (`px-5`)
  - Tablet (`640px–1023px`): `32px` (`px-8`)
  - Desktop (`>= 1024px`): `48px` (`px-12`)
- **Reading Measure:** Body copy constrained to `60ch–68ch` (`max-w-prose`).
- **Vertical Section Rhythm:**
  - Compact band: `py-14 md:py-20`
  - Standard editorial section: `py-20 md:py-28`
  - Feature / Hero breathing room: `pt-12 pb-20 md:pt-20 md:pb-28`
- **Grid System:** 12-column CSS Grid (`grid-cols-1 lg:grid-cols-12`) using asymmetric splits (`7/5`, `5/7`, `4/8`, `8/4`) rather than uniform 3-column card walls.
- **Responsive Breakpoints:** Standard Tailwind breakpoints (`sm: 640px`, `md: 768px`, `lg: 1024px`, `xl: 1280px`).

---

## 5. Component Primitives

### Buttons (`src/components/ui/Button.tsx`)
- **Primary:** `bg-accent-strong` (`Deep Terracotta`) + `text-surface-pure` (`Pure White`), sharp architectural `rounded-xs` (`2px`), `min-h-11` (`44px`), uppercase or refined medium `Manrope` tracking, hover darkens to `accent-hover`.
- **Secondary:** Transparent background, `1px` `border-ink` border, `text-ink`, hover fills `bg-ink` with `text-canvas`.
- **Secondary on Dark:** Transparent background, `1px` `border-border-dark`, `text-canvas`, hover fills `bg-canvas` with `text-ink`.
- **Ghost / Editorial Link:** Inline link with animated `1px` underline and subtle arrow translation (`translate-x-1`).

### Form Controls (`src/components/ui/FormField.tsx`)
- Clean editorial inputs on `Warm Sand` or `Soft Bone` with `bg-surface-pure` or bottom/full `1px` `border-border` rules, `min-h-11`, clear visible labels (never placeholder-only), `aria-invalid` and `aria-describedby` error linking, and strong `:focus-visible` `2px` `accent-strong` outline.

### Borders, Dividers & Image Treatments
- Hairline `1px` dividers (`border-border-subtle` on light, `border-border-dark` on dark).
- Zero heavy drop shadows; depth is communicated through surface tone shifts (`Soft Bone` ↔ `Warm Sand` ↔ `Charcoal`) and crisp editorial framing.
- Portfolio artwork frames use consistent aspect ratios (`aspect-[4/3]`, `aspect-[16/10]`, `aspect-[4/5]`) with subtle `scale-[1.03]` (`duration-500 ease-out`) image hover inside `overflow-hidden`.

---

## 6. Motion & Accessibility Principles

- Subtle, purposeful transitions (`200ms–450ms`, `cubic-bezier(0.22, 1, 0.36, 1)`).
- Above-the-fold hero content is **immediately visible** (never gated behind JS intersection observers).
- Global `@media (prefers-reduced-motion: reduce)` rule disables transitions and animations automatically.
- Skip-to-main-content link at top of `<body>`, visible focus rings on all interactive elements, semantic landmarks (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`).
