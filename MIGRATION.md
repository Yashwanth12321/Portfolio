# Migration to Astro

The portfolio moved from Next.js 15 (React) to Astro 7. The design, content and interactions are the same. The last Next.js version is kept at the git tag `nextjs-final`.

## Run it

Needs Node 22.23.4 or newer and pnpm 10.

| Command | What it does |
| --- | --- |
| `pnpm install` | Install packages |
| `pnpm dev` | Dev server at http://localhost:4321 |
| `pnpm build` | Static build in `dist/` |
| `pnpm preview` | Serve the build |
| `pnpm check` / `pnpm lint` | Type-check / lint |
| `pnpm test` | Build, then run the smoke tests |

The tests need a browser: run `pnpm exec playwright install chromium` once, or set `CHROMIUM_PATH`.

## Structure

```
src/
  pages/               Routes, 404 and robots.txt
  layouts/             BaseLayout: head, SEO, dock, analytics
  components/
    home/ projects/    Astro sections and cards
    layout/ shared/    Astro footer and shared pieces
    islands/           React components that run in the browser
    ui/ magicui/       React primitives used by the dock
  data/                Site content and its types
  assets/              Images optimized at build time
  styles/              Global CSS
tests/                 Smoke tests
```

Dependencies point one way: `pages` → `layouts` → `components` → `data`. ESLint stops `data/` from importing UI code.

## What moved where

| Before | After |
| --- | --- |
| 5 Next.js routes | 5 Astro pages, all static |
| Default Next.js 404 | `404.astro` with the same look |
| Experience card (React state) | Astro, plus a small script |
| Blur and card reveals (Motion) | CSS keyframes with the same curves |
| Glowing card borders (Motion) | CSS keyframes with the same curve |
| Footer fire (React effect) | Astro, plus a script using the existing Anime.js |
| `next/image`, `next/font` | Astro images and fonts |

## React islands

| Island | Hydration | Why it is still React |
| --- | --- | --- |
| `NavDock` | `client:idle` | Spring-based magnification and Radix tooltips. Its links work before it loads. |
| `DinoGame` | `client:visible`, 200px early | The game package is a React component. |

There is no mobile menu or form on the site.

## Dependencies

- **Added:** `astro`, `@astrojs/react`, `@astrojs/sitemap`, `@tailwindcss/vite`, `@astrojs/check`, `eslint-plugin-astro`, `eslint-plugin-react-hooks`, `typescript-eslint`.
- **Removed:** `next`, `eslint-config-next`, `@eslint/eslintrc`, `@tailwindcss/postcss`, `@radix-ui/react-slot`.
- **Upgraded:** Tailwind CSS 4.1 → 4.3 and ESLint 9 → 10, as the new tools require.

## Performance

Both production builds were served locally with gzip. The Next.js build is 15.5.31.

| Page | JavaScript before | After | Total before | After |
| --- | --- | --- | --- | --- |
| `/` | 219 kB | 118 kB | 259 kB | 142 kB |
| `/` with the game loaded | 219 kB | 145 kB | 254 kB | 170 kB |
| `/projects` | 193 kB | 111 kB | 256 kB | 168 kB |
| `/coolstuff` | 193 kB | 111 kB | 264 kB | 176 kB |
| `/learnings`, `/about` | 192 kB | 111 kB | 215 kB | 130 kB |

Lighthouse on `/` (mobile, median of 3 runs):

| | Before | After |
| --- | --- | --- |
| Performance | 94 | 100 |
| Accessibility | 98 | 100 |
| Best practices | 92 | 92 |
| SEO | 100 | 100 |
| Largest Contentful Paint | 3.1 s | 1.9 s |
| Total Blocking Time | 75 ms | 0 ms |

These are local lab numbers, not real visitor data.

## SEO

- Each page has its own title. Before, every page was called "Portfolio".
- Added descriptions, Open Graph and X card tags, canonical URLs, a sitemap, `robots.txt` and Person structured data.
- Each page has one `<h1>` and headings in order. Images have better alt text.
- Pages are readable without JavaScript. Before, content stayed invisible until it ran.
- `/about` is marked `noindex` while it is under construction. To publish it, remove `noindex` in `about.astro` and its entry in `unlisted` in `astro.config.ts`.

Canonical URLs, the social image and the sitemap need the site's address. Vercel provides it during builds. Elsewhere, set `SITE_URL`.

## Verification

The two builds were compared in Chromium on 6 URLs at 5 widths. Page sizes match exactly and no visible element moved by more than 0.03px. The remaining pixel differences are faint, mostly from recompressed images. Clicks, hovers, scroll lock, tooltips and navigation behave the same.

## Things to know when editing

- `#fireNodes1` in the footer is empty on purpose. `footer.scss` sizes the next container by position.
- `Dock` only magnifies `DockIcon` elements that are its direct children.
- The dino package cannot be server-rendered, so it is imported in the browser.
- The two easing curves in `BlurReveal` are one ease-out curve split at the middle keyframe.

## Limitations and remaining debt

- Links are now full page loads instead of client-side transitions. They are prefetched on hover.
- The dock's React and Motion code is most of the remaining JavaScript, and it loads on every page.
- Broken links: both live demos (Blog and Claims Management) and the `UrlShortner` repository.
- The avatar is served small and looks soft, and the company logo is stretched. Both were kept as they were.
- Project images are clipped on small phones, as before.
- Unused files in `public/`: `eye.png`, `view.png`, `github-mark.zip`, `github-mark/`, `projects/`.
- `eslint-plugin-jsx-a11y`, pulled in by the Astro plugin, does not list ESLint 10 as supported yet. Linting works.
