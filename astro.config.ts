import react from "@astrojs/react";
import sitemap from "@astrojs/sitemap";
import vercel from "@astrojs/vercel";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig, envField, fontProviders } from "astro/config";

const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const site = process.env.SITE_URL ?? (vercelHost && `https://${vercelHost}`);

const unlisted = ["/about"];

export default defineConfig({
  site,
  adapter: vercel(),
  env: {
    schema: {
      // Lets "Lately" see private repos. Optional: without it, only public ones appear.
      GITHUB_TOKEN: envField.string({ context: "server", access: "secret", optional: true }),
    },
  },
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
