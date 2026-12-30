# Portfolio

My portfolio site, built with Astro, React and Tailwind CSS.

```sh
pnpm install
pnpm dev
pnpm build
```

The "Lately" list on the home page reads GitHub through `/api/lately.json`. Set `GITHUB_TOKEN` (a
fine-grained, read-only token) to include private repos, which show only their name and date. Names,
descriptions and hidden repos are in `src/data/lately.ts`.
