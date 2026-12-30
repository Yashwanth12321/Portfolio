# Refactoring notes

> This describes the earlier Next.js refactor. The site now runs on Astro: see [MIGRATION.md](MIGRATION.md).

A structural refactor of the portfolio. The goal was cleaner code with no visual change.

## Original assessment

Stack: Next.js 15 (App Router), React 19, TypeScript (strict), Tailwind CSS 4, shadcn/Radix, Motion, Anime.js, pnpm. There is no data fetching and no global state. There was no test suite. All pages are static.

| Area | Finding |
| --- | --- |
| Oversized component | `app/page.tsx` was 272 lines and held every home section, the accordion state and all animation config. |
| Duplication | The blur-in animation was pasted 9 times and the gradient `<hr>` 8 times. `/projects` and `/coolstuff` were near copies. Each project stored the same text as `description` and `briefDescription`. |
| Client boundary | The home, projects and cool stuff pages were entirely client components. |
| Direct DOM access | The footer used `getElementById`/`querySelectorAll`. The dino hint was written with `innerHTML`. |
| Leaks | Footer animations were never stopped. Leaving the page while hovering the game left `<body>` scroll-locked. |
| Dead work | Two of the four footer animations targeted elements that do not exist. |
| Types and naming | Lowercase types (`skill`, `cracked`), a shadowed `DockIconProps`, and an `Experience.logo` field that was ignored in favour of a hardcoded path. |
| Accessibility | The experience card was a click-only `<div>`. Projects without a demo rendered an empty link. |
| Dependencies | A runtime package was in `devDependencies`. Next.js had critical advisories. |

## Folder structure

```
src/
  app/                 Routes only. Pages compose components.
  components/
    home/              Sections used by the home page
    projects/          ProjectCard, and ProjectsView shared by /projects and /coolstuff
    layout/            NavDock, Footer (with footer.scss)
    shared/            BlurReveal, GradientDivider, UnderConstruction
    ui/, magicui/      Vendored primitives
    icons.tsx          Inline SVG icons
  data/                Site content, with its types
  lib/                 cn()
tests/                 Playwright smoke tests
```

Dependencies point one way: `app` → `components` → `data`. An ESLint rule stops `data/` from importing UI code.

Types stay next to the data they describe. No `hooks/` folder was added, because no stateful logic is used in more than one place.

## Changes

- **Home page:** split into `HomeNav`, `Hero`, `ExperienceSection`, `ExperienceCard`, `SkillsSection`, `WorkLinks` and `DinoGame`.
- **Shared pieces:** `BlurReveal` and `GradientDivider` replace the pasted copies. `ProjectsView` replaces two page bodies.
- **State:** the accordion state moved from the page into `ExperienceSection`, so toggling a card no longer re-renders the whole page.
- **Home wrapper:** the outer `motion.main` is now a plain `<main>`. Its filter value (`blur(10px) y:20`) was invalid CSS, so it never had a visible effect.
- **Footer:** uses refs and stops its animations on unmount. The two animations with no targets are gone.
- **DinoGame:** the hint is React state, and the scroll lock is an effect with cleanup.
- **NavDock:** link data moved to `data/navigation.ts`, which names icons by key. `NavDock` maps keys to icon components. One `DockLink` replaces two copies of the markup.
- **ProjectCard:** the commented-out status badge and the unreachable placeholder image were removed.
- **Content types:** `demo` is optional instead of an empty string. `Project.status` and `Experience.location` were removed because nothing read them. Skills are plain strings.
- **BackgroundGradient:** its two layers share one gradient and one animation config.
- **Dead code removed:** the analog clock, starry background, border beam, shine border, the old dino game (source, images and zip) and an unused YouTube icon. All of it is still in git history.
- **Accessibility:** the experience card chevron is a real button with `aria-expanded`. Empty demo links are no longer rendered.

## Performance

First-load JS as reported by `next build`:

| Route | Before | Refactor only | With Next.js 15.5.31 |
| --- | --- | --- | --- |
| `/` | 168 kB | 169 kB | 170 kB |
| `/projects`, `/coolstuff` | 158 kB | 149 kB | 151 kB |
| `/about`, `/learnings` | 101 kB | 101 kB | 103 kB |

The home page did not get smaller, because its animation libraries and game are still needed.

## Dependencies

| Change | Why |
| --- | --- |
| `next` 15.2.2 → 15.5.31 | Critical unauthenticated remote code execution advisories. 15.2.8, proposed on the Vercel bot branch, still had some open. Same major version. |
| `eslint-config-next` → 15.5.31 | Keeps it matched to `next`. |
| Added `@playwright/test` (dev) | The repo had no tests, and nothing installed could drive a browser. Upkeep is one version bump now and then. |
| Removed `react-clock` | Only the unused clock imported it. |
| `react-chrome-dino` → `dependencies` | It is imported at runtime. |
| `@types/animejs` → `devDependencies` | Types only. |

## Verification

TypeScript, ESLint and the production build pass. The original and refactored builds were compared in Chromium on 6 URLs (5 routes and the 404 page) at 5 widths (320, 375, 640, 768 and 1440 px), plus the opened experience card.

- **Refactor alone:** every screenshot was pixel-identical.
- **With Next.js 15.5.31:** all pages match except the avatar and company logo on the home page. Their pixels differ slightly (at most 27 of 255 per channel) because the upgrade brings a newer image encoder. Size and position are the same, and nothing outside those two images changed.
- **Interactions checked:** accordion by mouse and keyboard, dock magnification and tooltip, dino hint, scroll lock and gameplay, flame movement, and internal navigation.
- **Not covered by the pixel comparison:** the flames, the glowing card borders and the game were hidden in the screenshots because they never hold still. They were compared by eye. The timing of the entrance animations was carried over in code but not measured.

- **Later cleanup** (dead code, types, gradient): identical to the Next.js 15.5.31 build in every screenshot.

### Running the tests

`pnpm test` builds the site and runs the smoke tests. Run `pnpm exec playwright install chromium` once first, or set `CHROMIUM_PATH` to an installed Chromium.

## Known technical debt

- **Unused public files:** `github-mark.zip`, `github-mark/__MACOSX/`, `eye.png`, `view.png`, `projects/socialmedia`, `projects/spotifyplaylistdownload.jpg`, and the `file`, `next`, `vercel` and `window` SVGs.
- **`package-lock.json` is stale.** `npm ci` fails with it. The project uses pnpm.
- **`/favicon.png` does not exist** but is referenced in the metadata, so it returns 404.
- **Both project demo links return 404** (Blog and Claims Management).
- **`next lint` is deprecated** and is removed in Next.js 16.
- **`pnpm audit --prod` still reports 13 advisories** (10 high, 3 moderate) in transitive packages: `immutable`, `nanoid`, `picomatch`, `postcss` and `source-map-js`.

## Recommendations

These change output or content, so they were left out:

1. Make project images fluid. They are fixed at 300px and get clipped on small phones.
2. Render the avatar at its displayed size. It is requested at 40px and shown at 80px.
3. Use one `<h1>` per page.
4. Respect `prefers-reduced-motion`.
