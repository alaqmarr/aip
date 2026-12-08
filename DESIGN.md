# Design System Specification: Alfa Industrial Products

## Brand Identity & Palette

| Token | Hex | Role |
|---|---|---|
| `--color-brand-navy` | `#071936` | Primary ink, hero/footer ground, primary actions |
| `--color-brand-navy-mid` | `#0d264c` | Elevated dark card & ledger surface |
| `--color-brand-navy-light` | `#163a70` | Hover state for navy actions & dark navigation |
| `--color-brand-steel` | `#2c4e80` | Secondary headings, labels, specifications |
| `--color-brand-muted` | `#4a658a` | Supporting body text (high contrast on white/surface) |
| `--color-brand-surface` | `#f4f7fc` | Light honeycomb ground, secondary bands, inputs |
| `--color-brand-surface-alt` | `#e9eff8` | Media fallback frame ground, subtle badges |
| `--color-brand-line` | `#d5e1f0` | Light hairline borders and dividers |
| `--color-brand-line-dark` | `#1c3d6e` | Dark-ground hairline borders and dividers |
| `--color-brand-sun` | `#f59e0b` | Primary industrial amber accent and focus rings |
| `--color-brand-sun-light` | `#fbbf24` | Amber hover accent |
| `--color-brand-sun-dark` | `#b45309` | Accessible amber text on light backgrounds & input carets |
| `--color-whatsapp` | `#1fa855` | Direct WhatsApp sales actions |
| `--color-whatsapp-dark` | `#188c45` | WhatsApp hover state |

Pure black (`#000000`, `bg-black`, `text-black`, `gray-900`) is forbidden across all surfaces.

## Typography

* **Display (`Space Grotesk`)**: Headings (`h1` to `h6`), primary navigation links, and primary buttons (`letter-spacing: -0.025em`, `overflow-wrap: break-word`, `text-wrap: balance`).
* **Body & UI Labels (`IBM Plex Sans`)**: Copy, form labels, navigation breadcrumbs, category labels, and table column headers. Avoid uppercase tracked monospace eyebrows above headings.
* **Monospace (`IBM Plex Mono`)**: Reserved strictly for real technical/tabular data: product codes (`AIP-XXXXX`), GSTIN (`36AAOFA4103E1ZV`), phone numbers, URL slugs, CSV bulk paste boxes, and item counts (`font-variant-numeric: tabular-nums`).

## Surface Modes

1. **Persuade (`(client)` public catalog)**: Full-width honeycomb navy hero and light catalog bands (`w-full`, responsive edge gutters `px-6 sm:px-10 lg:px-16 xl:px-20 2xl:px-24`), real industrial product photography (`object-cover object-center`), clean architectural hairline-divided sections (no repetitive card grids or nested cards), and direct WhatsApp + quote actions.
2. **Operate (`/admin` console)**: Calm, high-contrast workspace (`min-h-dvh`), active route state in navigation, 2-step accessible delete confirmation (`ConfirmDeleteButton`), mobile card rows (`md:hidden`) alongside desktop tables (`hidden md:block`), and 16px+ mobile inputs (`text-base sm:text-sm`) to prevent iOS zoom.

## Motion & Browser Surfaces

* **Curves & Durations**:
  * `--ease-out: cubic-bezier(0.23, 1, 0.32, 1)`
  * `--ease-in-out: cubic-bezier(0.77, 0, 0.175, 1)`
  * `--ease-drawer: cubic-bezier(0.32, 0.72, 0, 1)`
  * `--duration-press: 130ms`, `--duration-ui: 200ms`, `--duration-reveal: 420ms`
* **Guardrails**: Zero `transition-all`. Animate compositor properties only (`transform`, `opacity`, `border-color`, `box-shadow`, `background-color`). Card/photo hover transforms are gated behind `@media (hover: hover) and (pointer: fine)`.
* **Accessibility & Browser Polish**: `overflow-x: clip` on `html` and `body`, global instant `:focus-visible` outlines (`#f59e0b`), `.skip-link`, `caret-color: #b45309`, themed selection & scrollbars, `@media (prefers-reduced-motion: reduce)`, and `@media (prefers-reduced-transparency: reduce)`.

## Content & SEO Discipline

* Terminology: always **"Products"** / **"Product"** (never "parts").
* Zero em-dashes across UI copy, headings, metadata, and structured data.
* Verified company identity only (Ranigunj, Secunderabad, Telangana 500003; GSTIN `36AAOFA4103E1ZV`; Partner Mr. C. Y. Abbas; `https://alfahyd.com`).
* Catalog product detail pages emit `ItemPage` + `Thing` + `BreadcrumbList` JSON-LD (never unpriced `Product` `Offer` blocks).
