export const siteMetadata = {
  name: "WebSmith Creations",
  origin: "https://websmithcreations.ca",
  author: "WebSmith Creations",
  language: "en",
  locale: "en_CA",
  themeColor: "#f7f3ec",

  defaultSocialImage: {
    src: "/og-preview.png",
    alt: "WebSmith Creations logo and website design tagline on a dark navy background",
    width: 1729,
    height: 910,
  },
};

export function getAbsoluteUrl(path) {
  return new URL(path, siteMetadata.origin).href;
}
