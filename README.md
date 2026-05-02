# Groundstate Protocol — Marketing site

The trust layer for environmental RWAs. Production-grade Next.js 15 marketing site.

## Stack

- **Next.js 15** (App Router) with TypeScript
- **Tailwind CSS v4**
- **Framer Motion** for animations
- **lucide-react** for icons
- **next-intl** for i18n (EN / ES)
- **next-themes** for dark / light theming

## Quickstart

```bash
pnpm install      # or: npm install / yarn install / bun install
pnpm dev          # http://localhost:3000
```

Build:

```bash
pnpm build
pnpm start
```

The site is internationalized — `/en` and `/es` are the two locales (set in `src/i18n/routing.ts`). The default locale redirects to `/en`.

## Project structure

```
src/
├── app/
│   ├── [locale]/
│   │   ├── layout.tsx       # Locale layout, fonts, theme provider
│   │   └── page.tsx         # Composes all sections
│   ├── globals.css          # Design tokens, helpers, animations
│   └── favicon.ico
├── components/
│   ├── sections/            # Page sections (Hero, Problem, ...)
│   └── ui/                  # Logo, Button, LangToggle, ThemeToggle
├── i18n/
│   ├── request.ts
│   └── routing.ts
├── lib/
│   ├── fonts.ts             # next/font/google config
│   └── animations.ts
└── middleware.ts            # next-intl locale routing

messages/
├── en.json
└── es.json
```

## Design system

All design tokens live in `src/app/globals.css` under `:root` and `.dark`. Brand palette:

| Token | Hex | Usage |
|---|---|---|
| `--ground-black` | `#0B0F0D` | Dark background base |
| `--ground-black-deep` | `#060807` | Deepest dark surface |
| `--mineral-green` | `#1F3D34` | Deep accent |
| `--carbon-moss` | `#566B4F` | Mid accent |
| `--sand-ledger` | `#D8C7A3` | Warm accent |
| `--verification-lime` | `#B8FF5C` | **Primary signal** — used surgically |
| `--cloud-white` | `#F4F1EA` | Light background base |

Lime is the signal color — used only on logo dot, verified states, primary CTAs and accent eyebrows. Never on body text or large surfaces.

## Typography

- **Space Grotesk** — display + body (300-700)
- **IBM Plex Mono** — labels, asset IDs, hashes, technical metadata
- **Source Serif 4 italic** — editorial emphasis inside `<em>` within headings only

## Imagery

The site uses external image and video sources from Unsplash and Pexels. They are whitelisted in `next.config.ts` under `images.remotePatterns`. To replace any of them, search the components for the URLs and swap. Drone aerial footage and tropical-forest stills are intentional choices — replace only with assets of equivalent visual quality.

## Internationalization

To add a new translation, edit both `messages/en.json` and `messages/es.json` and keep the same key structure. To add a new language, also update `src/i18n/routing.ts` and `src/middleware.ts`.

## Theming

Default theme is dark. Tokens are mirrored under `.dark` and `:root` in `globals.css`. To customize, edit those blocks. The `ThemeToggle` component switches between them via `next-themes`.

## Notes

- All client components are marked `"use client"`.
- Section IDs are stable (`#protocol`, `#registry`, `#assets`, `#verticals`, `#manifesto`, `#contact`) — used by header anchor links.
- Animations respect `prefers-reduced-motion`.
- Mobile menu locks body scroll when open.
