import { defineConfig, fontProviders } from "astro/config";
import sitemap from "@astrojs/sitemap";
import react from "@astrojs/react";

const google = (name, cssVariable, weights, fallbacks) => ({
  provider: fontProviders.google(),
  name,
  cssVariable,
  weights,
  styles: ["normal"],
  subsets: ["latin"],
  fallbacks,
});

export default defineConfig({
  site: "https://cacho.dev",
  integrations: [sitemap({ filter: (page) => !page.endsWith("/lab/") }), react()],
  fonts: [
    google("Anton", "--font-anton", [400], ["sans-serif"]),
    google("Space Grotesk", "--font-space-grotesk", [500, 700], ["sans-serif"]),
    google("Space Mono", "--font-space-mono", [400, 700], ["monospace"]),
    google("IBM Plex Mono", "--font-plex-mono", [400, 600], ["monospace"]),
    google("Inter", "--font-inter", [400, 500, 600], ["sans-serif"]),
  ],
  experimental: {
    clientPrerender: true,
  },
  compressHTML: true,
  prefetch: {
    prefetchAll: true,
    defaultStrategy: "viewport",
  },
});
