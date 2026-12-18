import type { APIRoute } from "astro";

/*
  Everyone may read the site, AI assistants included: that's how they come to recommend it.
  Previews stay out of results through "noindex" on each page, which only works if the page can be read.
*/
export const GET: APIRoute = ({ site }) =>
  new Response(`User-agent: *\nAllow: /\n\nSitemap: ${new URL("/sitemap.xml", site).href}\n`);
