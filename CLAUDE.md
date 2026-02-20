# staten-island-grinding-service

Professional knife and tool sharpening service website for Staten Island, NY.

## Stack
Next.js 16 · TypeScript · Tailwind CSS 4 · React 19

## Structure (flat `app/`)
```
app/layout.tsx          root layout — Navbar + Footer + metadata
app/page.tsx            homepage — imports all section components
app/globals.css         Apple color tokens + animation utilities
components/
  Navbar.tsx            fixed top bar, transparent→blur on scroll, mobile menu
  Hero.tsx              full-viewport dark hero, headline + dual CTAs
  Services.tsx          6-card grid of sharpenable item types
  Process.tsx           3-step how-it-works with oversized step numbers
  Pricing.tsx           flat-rate per-item price table
  About.tsx             brand story + values, two-column layout
  Testimonials.tsx      3 customer quote cards
  FAQ.tsx               6-question accordion (useState per item)
  Contact.tsx           booking form + contact info sidebar
  Footer.tsx            dark footer, 3-col layout
```

## Design Tokens (globals.css)
- `--color-ink: #1D1D1F` — primary text (Apple near-black)
- `--color-ink-2: #6E6E73` — secondary text
- `--color-ink-3: #AEAEB2` — tertiary / captions
- `--color-surface: #F5F5F7` — alt section bg
- `--color-border: #D2D2D7` — dividers
- CTA buttons: `bg-[#1D1D1F] text-white hover:bg-[#3D3D3F]`

## Commands
```
npm run dev      start dev server (localhost:3000)
npm run build    production build
npm run lint     eslint
```
