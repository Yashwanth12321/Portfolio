import react from "@astrojs/react";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig, fontProviders } from "astro/config";

const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const site = process.env.SITE_URL ?? (vercelHost && `https://${vercelHost}`);

const unlisted = ["/about"];

export default defineConfig({
  site,
  trailingSlash: "never",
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
