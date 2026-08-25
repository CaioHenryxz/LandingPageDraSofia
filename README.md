# Sofia Marinho — Portfolio

Next.js 15 (App Router) · TypeScript · Tailwind v4 · Framer Motion · GSAP · Lenis

## Art direction — Clean & Clinical

Strict light mode. `#F8FAFC` canvas, `#0B1B3D` navy carrying all typography,
`#2563EB` cobalt reserved **exclusively** for interactive state, `#64748B` steel
for hierarchy and hairlines. Nothing else is permitted a colour — that
restriction is what produces the asepsis.

Type: **Newsreader** (display, editorial serif) against **Archivo**
(geometric sans for UI and body).

Photography is grayscale at rest under a cobalt duotone in `multiply`, and
resolves to colour on hover. Colour arriving *on interaction* is the reason
the images read as clinical rather than as stock.

## Run

```bash
npm install
npm run dev
```

## Structure

```
app/
  layout.tsx          fonts, providers, metadata
  page.tsx            section composition (server component)
  globals.css         Tailwind v4 @theme tokens
components/
  providers/
    LocaleProvider    PT/EN context typed against LocaleContent
    SmoothScroll      Lenis stepped by the GSAP ticker
  ui/
    MagneticButton    three-body magnetic physics
    ImageCard         mask reveal + counter-zoom + parallax + duotone
    Cursor            cobalt dot / inflating ring, [data-cursor] driven
    RevealText        masked word / line / block primitives
  sections/
    HeroSection       asymmetric 7/5 split, line reveal, 3-plane parallax
    Manifesto         counter-parallax editorial spread
    Timeline          vertical rail filling cobalt on scroll progress
    Disciplines       accordion rows with pointer-tracked light
    Contact           inverted navy plate
  layout/
    Nav               condensing header, layoutId underline, PT/EN
lib/
  content.ts          all copy, both locales, fully typed
  images.ts           verified Unsplash IDs
  hooks.ts            media-query helpers
  cn.ts               clsx + tailwind-merge
types/index.ts        LocaleContent · Milestone · Discipline
public/               sofia.jpg · sofia-marinho-cv.pdf
```

## Engineering notes

**MagneticButton** — three layers move at different rates inside one hit
area: shell at `strength`, label at `strength × 1.6`, halo at `strength × 0.45`.
The rate difference is the whole trick; a single element sliding toward the
cursor reads as a CSS transform, three layers separating and re-converging
read as mass. The spring is deliberately underdamped (`damping: 15`) so the
button overshoots on release. The hit area is padded past the visible shell
via `field`, so attraction begins *before* the pointer arrives.

**ImageCard** — the clip-path mask opens in 1.3s while the image
counter-scales 1.24 → 1 over 1.6s. The mask finishing first is what makes it
read as a camera settling. The image sits at 118% of frame height on a
spring-damped parallax carriage, so it drifts against the page.

**Timeline** — `scrollYProgress` drives `scaleY` on the cobalt bar directly.
Each node owns a second `useScroll` scoped to itself for its marker fill.
Both are driven by geometry rather than timers, so the fill front and the
node states cannot drift out of sync.

**SmoothScroll** — Lenis is stepped by `gsap.ticker` (not its own RAF) and
`ScrollTrigger.update` is bound to Lenis' scroll event. Two independent
loops is what causes pin jitter in most Lenis integrations.

All motion is gated behind `prefers-reduced-motion`; the custom cursor is
disabled on coarse pointers.

## Images

IDs in `lib/images.ts` were verified live against unsplash.com. Swap a photo
by replacing only the ID inside `u()`. `next.config.ts` whitelists
`images.unsplash.com` for `next/image`.
