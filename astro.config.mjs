// @ts-check
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://amrubbishclearance.co.uk",
  output: "static",
  trailingSlash: "never",
  // Emit about.html rather than about/index.html. Cloudflare Pages serves HTML files at their
  // extension-less path (/about), which is what trailingSlash never and every canonical expect.
  // The default directory format would make Cloudflare redirect /about to /about/ instead.
  build: {
    format: "file",
  },
  vite: {
    plugins: [tailwindcss()],
  },
  integrations: [
    sitemap({
      // Noindex utility pages are excluded from the sitemap.
      filter: (page) =>
        !["/404", "/thank-you", "/terms", "/privacy", "/cookies"].some(
          (path) => page === `https://amrubbishclearance.co.uk${path}`,
        ),
    }),
  ],
});
