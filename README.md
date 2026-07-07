# Guru Siyag Siddha Yoga — Merged Site

A single-page Next.js 16 site that **merges and re-themes** two sources into one:

- **[gurusiyag.org](https://gurusiyag.org/)** — overall structure, branding, Kundalini, Mission, Dhams, quotes, initiation, FAQ.
- **[the-comforter.org/en/benefitsofgssy.html](https://the-comforter.org/en/benefitsofgssy.html)** — the deep, three-part Benefits content.

All prose has been **lightly paraphrased** — the meaning is preserved, the wording is fresh.

## Stack

| Layer | Tech |
|-------|------|
| Framework | Next.js 16 (App Router) |
| Language | TypeScript (strict) |
| Styling | Tailwind CSS v4 (`@theme` tokens) |
| Icons | Lucide React |
| Fonts | Playfair Display (serif) + Inter (sans) |

## Sections

Hero → About → Mission → Kundalini → **Benefits (tabbed)** → Yogic Movements →
Quotes carousel → Sacred Dhams → Online Initiation CTA → FAQ accordion → Footer.

## Run locally

```bash
npm install
npm run dev
# open http://localhost:3000
```

## Structure

```
app/
  layout.tsx        # SEO metadata + fonts
  page.tsx          # composes all sections
  globals.css       # saffron design tokens
components/
  landing/          # 12 section components
  ui/               # button, section-heading
lib/utils.ts        # cn() helper
public/images/      # section imagery (downloaded from source)
```

## Note

Content is adapted for devotional, non-commercial use. Images were downloaded
from gurusiyag.org; `next.config.ts` also whitelists the source hosts as a
fallback.
