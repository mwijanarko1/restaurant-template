# Restaurant Template

Reusable website starter for independent restaurants, cafes, and bistros across the UK. The repository ships with placeholder branding, sample menu data, sample reviews, and vector artwork so you can fork it for a new venue without exposing an existing client.

## What is included

- **Next.js 16** (App Router) · **React 19** · **TypeScript**
- **Tailwind CSS v4**
- **Convex** for menu and guest reviews, with static fallbacks when not configured
- Placeholder content for:
  - Homepage hero, story, menu highlights, reviews, and visit section
  - `/menu` QR-friendly page
  - `/reviews` page
  - Social card, menu scan art, and sample photo illustrations

## Quick start

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## First things to replace

1. Update site identity and SEO in `src/lib/site.ts`.
2. Replace the sample menu in `src/lib/cafe-menu.ts` and `convex/defaultSiteMenu.ts`.
3. Replace the sample reviews in `src/lib/guest-reviews.ts` and `convex/defaultGuestReviews.ts`.
4. Swap the placeholder artwork in `public/`.
5. Set `NEXT_PUBLIC_APP_URL` and, if needed, `NEXT_PUBLIC_CONVEX_URL` in `.env.local`.

## Project layout

| Path | Purpose |
|------|---------|
| `src/app/page.tsx` | Home: header, hero, story, menu highlights, reviews, visit |
| `src/app/menu/page.tsx` | QR-friendly full menu page |
| `src/app/reviews/page.tsx` | Guest reviews page |
| `src/app/layout.tsx` | Fonts, metadata, JSON-LD, Convex provider |
| `src/app/globals.css` | Placeholder brand tokens, textures, base styles |
| `src/components/cafe/` | Restaurant sections and shared UI blocks |
| `src/components/seo/` | Structured data component |
| `src/lib/site.ts` | Site profile, copy, hours, socials, metadata helpers |
| `src/lib/cafe-menu.ts` | Menu types and static fallback content |
| `src/lib/guest-reviews.ts` | Review types and fallback reviews |
| `convex/` | Schema, queries, seed data, admin hooks |
| `public/` | Placeholder logo, OG card, menu scans, and sample illustrations |

For a repo map, see `docs/CODEBASE_MAP.md`.

## Environment

Copy `.env.example` to `.env.local` and set:

- `NEXT_PUBLIC_APP_URL` for canonical metadata
- `NEXT_PUBLIC_CONVEX_URL` if you want live menu and review content from Convex

## Tests

```bash
npm run test:run
```

## Build

```bash
npm run build
```

After a fresh Convex deployment, seed the placeholder data with:

```bash
npm run convex:seed
```

## License

[MIT](LICENSE)
