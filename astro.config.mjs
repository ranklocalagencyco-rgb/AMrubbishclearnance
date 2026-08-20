// @ts-check
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://amrubbishclearance.co.uk",
  output: "static",
  trailingSlash: "never",
  vite: {
    plugins: [tailwindcss()],
  },
  integrations: [
    sitemap({
      // Noindex utility pages are excluded from the sitemap.
      filter: (page) =>
        !["/thank-you", "/terms", "/privacy-policy", "/cookies"].some(
          (path) => page === `https://amrubbishclearance.co.uk${path}`,
        ),
    }),
  ],
});
