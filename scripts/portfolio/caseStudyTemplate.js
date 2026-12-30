import { siteMetadata, getAbsoluteUrl } from "../../src/data/siteMetadata.js";

import { getCaseStudyPath } from "../../src/data/portfolio/projectSelectors.js";

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

export function renderCaseStudyPage(project) {
  const title = `${project.seo.title} | ${siteMetadata.name}`;
  const description = project.seo.description;
  const socialDescription = project.seo.socialDescription;
  const canonicalUrl = getAbsoluteUrl(getCaseStudyPath(project));

  const socialImage = project.media.social ?? siteMetadata.defaultSocialImage;

  const socialImageUrl = getAbsoluteUrl(socialImage.src);

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "name": project.seo.title,
        "description": project.seo.structuredDataDescription,
        "url": canonicalUrl,
        "isPartOf": {
          "@id": getAbsoluteUrl("/#website"),
        },
        "publisher": {
          "@id": getAbsoluteUrl("/#organization"),
        },
      },
      {
        "@type": "BreadcrumbList",
        "itemListElement": [
          {
            "@type": "ListItem",
            "position": 1,
            "name": "Home",
            "item": getAbsoluteUrl("/"),
          },
          {
            "@type": "ListItem",
            "position": 2,
            "name": "Case studies",
            "item": getAbsoluteUrl("/#work"),
          },
          {
            "@type": "ListItem",
            "position": 3,
            "name": project.name,
          },
        ],
      },
    ],
  };

  const jsonLd = JSON.stringify(structuredData, null, 2).replaceAll(
    "<",
    "\\u003c",
  );

  return `<!doctype html>
<html lang="${escapeHtml(siteMetadata.language)}">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />

    <title>${escapeHtml(title)}</title>
    <meta name="description" content="${escapeHtml(description)}" />
    <meta name="author" content="${escapeHtml(siteMetadata.author)}" />
    <meta name="theme-color" content="${escapeHtml(siteMetadata.themeColor)}" />

    <link rel="canonical" href="${escapeHtml(canonicalUrl)}" />

    <meta property="og:type" content="website" />
    <meta property="og:locale" content="${escapeHtml(siteMetadata.locale)}" />
    <meta property="og:site_name" content="${escapeHtml(siteMetadata.name)}" />
    <meta property="og:title" content="${escapeHtml(title)}" />
    <meta property="og:description" content="${escapeHtml(socialDescription)}" />
    <meta property="og:url" content="${escapeHtml(canonicalUrl)}" />

    <meta property="og:image" content="${escapeHtml(socialImageUrl)}" />
    <meta property="og:image:alt" content="${escapeHtml(socialImage.alt)}" />
    <meta property="og:image:width" content="${escapeHtml(socialImage.width)}" />
    <meta property="og:image:height" content="${escapeHtml(socialImage.height)}" />

    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${escapeHtml(title)}" />
    <meta name="twitter:description" content="${escapeHtml(socialDescription)}" />
    <meta name="twitter:image" content="${escapeHtml(socialImageUrl)}" />
    <meta name="twitter:image:alt" content="${escapeHtml(socialImage.alt)}" />

    <link rel="apple-touch-icon" sizes="180x180" href="/favicons/apple-touch-icon.png" />
    <link rel="icon" type="image/png" sizes="32x32" href="/favicons/favicon-32x32.png" />
    <link rel="icon" type="image/png" sizes="16x16" href="/favicons/favicon-16x16.png" />
    <link rel="icon" href="/favicons/favicon.ico" />
    <link rel="manifest" href="/site.webmanifest" />

    <script type="application/ld+json">
      ${jsonLd}
    </script>
  </head>

  <body data-case-study="${escapeHtml(project.slug)}">
    <div id="root"></div>
    <script type="module" src="/src/caseStudyMain.jsx"></script>
  </body>
</html>
`;
}
