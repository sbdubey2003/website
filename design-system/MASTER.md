# N4T (Network 4 Technologies) — Master Design System

## 1. Product & Aesthetic Direction
- **Product:** B2B & SME Enterprise IT Infrastructure, Hardware Procurement, Structured Networking, IP CCTV Surveillance, and 24x7 IT AMC Platform (`https://www.n4t.in`).
- **Design Language:** **Daylight Precision Command Deck** — crisp high-trust light surface (`#f8fafc` / `#ffffff`) paired with deep-navy NOC telemetry accents (`#0a0f1d` / `#172554`), hairline `1px` structural borders, subtle dot-matrix/grid spatial geometry, and tactile micro-interactions powered by ReactBits + `motion/react`.

## 2. Color Tokens & Contrast Rules (WCAG AA >= 4.5:1)
- **Canvas:** `#f8fafc` (`slate-50`)
- **Surface Elevated:** `#ffffff` with `1px` `#e2e8f0` (`slate-200`) border
- **Primary Ink:** `#0f172a` (`slate-900`) — ratio ~16:1 on white
- **Secondary Ink:** `#475569` (`slate-600`) — ratio ~7.5:1 on white (avoid `slate-400` text on light backgrounds)
- **Brand Primary:** `#2563eb` (`primary-600`) / `#1d4ed8` (`primary-700`)
- **Brand Secondary (Telemetry Cyan):** `#06b6d4` / `#0891b2`
- **SLA / Online Accent:** `#047857` (`emerald-700`, ~5.48:1 on white) for text and solid CTA buttons; `#10b981` reserved for decorative live indicator dots
- **Dark Telemetry Contrast Surface:** `#0a0f1d` → `#172554`

## 3. Typography & Hierarchy
- **Display Headings (`h1`–`h6`):** `Outfit Variable` (`font-display`), tight tracking (`-0.02em`), strong weight contrast (`700`–`800`)
- **Body & UI:** `Plus Jakarta Sans Variable` (`font-sans`), `14px`–`18px`, `line-height: 1.6`
- **Technical Telemetry / Metrics:** Monospace numerals (`font-mono tabular-nums`)

## 4. Motion & Accessibility Contract
- **SSR & First Paint Visibility:** Never render primary headings or copy at `opacity: 0` on SSR; animations enhance cleanly after mount (`initial={false}` or compositor transform transitions).
- **Compositor-Only Motion:** Animate `transform`, `opacity`, `clip-path`, and CSS custom properties (`--spotlight-x/y`); never animate `width`, `height`, `top`, `left`.
- **Reduced Motion:** Honor `prefers-reduced-motion` via `useReducedMotion()` and CSS `@media (prefers-reduced-motion: no-preference)`.
- **WCAG 2.2.2 Persistent Motion Control:** Auto-scrolling `LogoLoop` includes an accessible Pause/Play toggle button.
- **Touch Targets & Semantics:** Native `<button>` / `<a href>` controls (`>= 24x24px` target spacing, `>= 44px` primary buttons), `:focus-visible` rings, `aria-current="page"`, and `hidden="until-found"` for FAQ accordions.

## 5. ReactBits Component Mapping
| ReactBits Component | Application in N4T |
|---|---|
| `DotGrid` | Hero technical dot-matrix backdrop reacting subtly to pointer proximity |
| `BlurText` | Smooth optical focus entrance on section & inner-page headlines |
| `GradientText` | Living blue-cyan-emerald shimmer on Hero `"Zero Downtime."` & key emphasis |
| `ShinyText` | Metallic light sweep across section eyebrow pills |
| `DecryptedText` | Telemetry status decoding on Hero Command Hub labels & SLA callouts |
| `CountUp` | Smooth animated rolling counters for Hero KPIs & live AMC Estimator `₹` quote |
| `SpotlightCard` | Cursor-tracked radial glow across Services, WhyChooseUs, Service Detail, and Blog cards |
| `TiltedCard` | Tactile 3D spring perspective tilt on the Hero Operations Command Hub & AMC Summary Card |
| `GlareHover` | Specular diagonal sheen sweep on Partner cards & OEM brand showcase tiles |
| `StarBorder` | Orbiting luminous border accent on primary Hero CTA & featured AMC plan |
| `Magnet` | Subtle magnetic cursor pull on primary CTAs & AI Bot trigger |
| `ClickSpark` | Lightweight canvas micro-spark feedback on interactive clicks |
| `LogoLoop` | Continuous infinite OEM partner marquee with edge fade masks & WCAG Pause/Play control |
| `AnimatedList` | Staggered spring list items inside the Hero Command Hub telemetry tabs |
| `Stepper` | Interactive 4-Step Implementation Process walkthrough on every `/services/<slug>` page |
| `AnimatedAccordion` | Searchable (`hidden="until-found"`), keyboard-accessible FAQ disclosure on service pages |
