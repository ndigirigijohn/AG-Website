import type { APIRoute } from "astro";
import { pageList } from "../data/pages.ts";

export const GET: APIRoute = ({ site }) => {
  const urls = pageList.map((page) => `<url><loc>${new URL(page.path, site).href}</loc></url>`);
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls.join("")}</urlset>\n`,
    { headers: { "Content-Type": "application/xml" } },
  );
};
