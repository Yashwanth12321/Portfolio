import react from "@astrojs/react";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig, fontProviders } from "astro/config";

// Vercel sets VERCEL_PROJECT_PRODUCTION_URL during builds. Set SITE_URL to
// override it. Canonical URLs, social URLs and the sitemap need one of them.
const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const site = process.env.SITE_URL ?? (vercelHost && `https://${vercelHost}`);

// Placeholder pages stay out of search results.
const unlisted = ["/about"];

export default defineConfig({
  site,
  trailingSlash: "ignore",
  prefetch: { prefetchAll: true },
  integrations: [
    react(),
    ...(site
      ? [
          sitemap({
            filter: (page) => !unlisted.includes(new URL(page).pathname.replace(/\/$/, "")),
          }),
        ]
      : []),
  ],
  fonts: [
    {
      provider: fontProviders.google(),
      name: "Quantico",
      cssVariable: "--font-quantico",
      weights: [400],
      styles: ["normal"],
      subsets: ["latin"],
      fallbacks: ["sans-serif"],
    },
  ],
  vite: { plugins: [tailwindcss()] },
});
