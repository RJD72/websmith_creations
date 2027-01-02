import { writeFile } from "node:fs/promises";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

import { projects } from "../../src/data/portfolio/projects.js";
import { getAbsoluteUrl } from "../../src/data/siteMetadata.js";

const projectRoot = fileURLToPath(new URL("../../", import.meta.url));

const pages = [
  "/",
  ...projects.map((project) => project.internalUrl),
  "/web-design-huron-county/",
  "/privacy/",
];

function escapeXml(value) {
  return String(value)
    .replaceAll("&", "&amp")
    .replaceAll("<", "&lt")
    .replaceAll(">", "&gt")
    .replaceAll('"', "&quot")
    .replaceAll("'", "&apos");
}

const entries = pages.map(
  (page) => `   <url>
      <loc>${escapeXml(getAbsoluteUrl(page))}</loc>
    </url>`,
);

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries.join("\n")}
</urlset>
`;

const sitemapPath = join(projectRoot, "public", "sitemap.xml");

await writeFile(sitemapPath, sitemap, "utf8");

console.log(`Successfully generated sitemap with ${pages.length} URLs.`);
