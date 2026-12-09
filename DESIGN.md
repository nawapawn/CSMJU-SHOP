# DESIGN.md — CSMJU SHOP Design System

> Single Source of Truth for AI Agents & Engineers working on **CSMJU SHOP** (Computer Science, Maejo University — 30th Anniversary).

## 1. Visual Identity
- **Concept**: Cobalt Editorial Commerce
- **Personality**: Contemporary, editorial, high-contrast, geometric, university merchandise brand.
- **Anti-Patterns (DO NOT USE)**:
  - No rounded corners (`border-radius: 0px` globally).
  - No cream/beige (`#F0EEEA`) page backgrounds.
  - No generic SaaS purple-gradient cards or pill buttons.

## 2. Color Tokens
| Token | Hex | Usage |
| :--- | :--- | :--- |
| `--cobalt` | `#1F3FC3` | Primary CTA, active nav indicator, prices, cart badge |
| `--cobalt-hover` | `#1735A8` | Primary button hover |
| `--bg-main` | `#FFFFFF` | Main page & card background |
| `--bg-secondary` | `#F8FAFC` | Subtle neutral surface (image frames, summary box) |
| `--text-primary` | `#171717` | Headlines, product titles, primary body |
| `--text-secondary` | `#64748B` | Metadata, secondary copy |
| `--border` | `#D9DDE5` | Card borders, input borders, thin dividers |
| `--navy-sidebar` | `#0F172A` | Admin sidebar only |
| `--ios-purple` | `#7C3AED` | Top page-transition progress bar only |

## 3. Typography
- **Thai**: `Noto Sans Thai` (400, 500, 600, 700, 800)
- **Latin / Display**: `Plus Jakarta Sans` (500, 700, 800)
- **Hierarchy**: Bold editorial headings (`tracking-tight`), clear price emphasis (`font-extrabold text-[#1F3FC3]`), compact uppercase metadata (`text-[11px] tracking-widest`).

## 4. Layout & Geometry
- **Container**: `max-w-6xl mx-auto px-4`
- **Grid**: 4 columns desktop (`lg:grid-cols-4`), 2 columns mobile (`grid-cols-2`), `gap-4`.
- **Geometry**: Strict `0px` border-radius on all buttons, inputs, cards, modals, drawers, badges, and tables.
- **Section Dividers**: `border-b border-[#171717]` for major section headers; `border-[#D9DDE5]` for subtle item separation.

## 5. Motion & Interaction (iOS-Inspired)
- **Snappy Spring**: `cubic-bezier(0.22, 1, 0.36, 1)` — Page transitions (`<ClientRouter />`), Cart Drawer slide, card hover lift (`-3px`).
- **Bouncy Spring**: `cubic-bezier(0.34, 1.56, 0.64, 1)` — Cart badge pop (`badge-pop`).
- **Tactile Press**: `transform: scale(0.96)` on active buttons and variant selectors.
- **Page Loader**: 3px purple gradient progress bar (`#7C3AED` → `#A855F7`) hooked to `astro:before-preparation` / `astro:page-load`.
- **Accessibility**: Always respect `prefers-reduced-motion: reduce`.

## 6. Architecture Rules
- **Stack**: Astro 5 + React 19 Islands (`client:load`) + Tailwind CSS v4.
- **Data Source**: `src/data/products.ts` (8 baseline products) and `src/lib/cart.ts` (`localStorage` key `csmju_cart`).
- **Routes**: `/`, `/products`, `/product/[id]`, `/checkout`, `/login`, `/admin`.
