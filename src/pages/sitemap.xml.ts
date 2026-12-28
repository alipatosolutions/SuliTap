import type { APIRoute } from "astro";
import { readyPages } from "../data/site";
import { shopTypes } from "../data/shopTypes";
import { guides } from "../data/guides";

const staticPageFiles = Object.keys(import.meta.glob("./**/*.astro"));

const staticPaths = staticPageFiles
  .filter((file) => !file.includes("[") && !/\/_/.test(file))
  .map((file) =>
    file
      .replace(/^\./, "")
      .replace(/\/index\.astro$/, "/")
      .replace(/\.astro$/, "/"),
  )
  .filter((path) => !/^\/(404|500)\/$/.test(path));

const escapeXml = (value: string) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");

export const GET: APIRoute = ({ site, url }) => {
  const base = site ?? new URL(url.origin);

  const paths = Array.from(
    new Set([
      ...staticPaths,
      ...shopTypes.map((shop) => `/for/${shop.slug}/`),
      ...guides.map((guide) => `/guides/${guide.slug}/`),
      ...readyPages.map((page) => `/${page.slug}/`),
    ]),
  ).sort((a, b) => (a === "/" ? -1 : b === "/" ? 1 : a.localeCompare(b)));

  const urls = paths
    .map((path) => `  <url>\n    <loc>${escapeXml(new URL(path, base).href)}</loc>\n  </url>`)
    .join("\n");

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    urls,
    "</urlset>",
    "",
  ].join("\n");

  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
    },
  });
};
