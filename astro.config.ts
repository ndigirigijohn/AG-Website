import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "astro/config";
import headers from "./deploy/headers.json" with { type: "json" };
import { liveProblems } from "./src/lib/live-check.ts";

// `pnpm build:live` is the only build search engines may list. Every other build is a preview.
const live = process.env.LIVE === "1";

// The address the site is served from, for link previews and the sitemap.
// The second one is set by the preview host; it goes when vercel.json does.
const previewHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const site = process.env.SITE_URL ?? (previewHost && `https://${previewHost}`);

if (live) {
  const problems = liveProblems();
  if (!site) problems.push("SITE_URL isn't set");
  if (problems.length > 0) {
    throw new Error(`Not ready to go live:\n${problems.map((p) => `  - ${p}`).join("\n")}`);
  }
}

export default defineConfig({
  site: site || "http://localhost:4321",
  trailingSlash: "never",
  build: {
    // services.html, served as /services.
    format: "file",
    // Separate files, so the content rules in deploy/headers.json can stay strict.
    inlineStylesheets: "never",
  },
  // `pnpm preview` sends the same security rules as the real host.
  server: ({ command }) => ({ headers: command === "preview" ? headers : {} }),
  devToolbar: { enabled: false },
  vite: {
    plugins: [tailwindcss()],
    // Never turn small images or scripts into inline data: the content rules would block them.
    build: { assetsInlineLimit: 0 },
    define: { "import.meta.env.LIVE": JSON.stringify(live) },
  },
});
