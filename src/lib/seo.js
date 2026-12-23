import { ORG_NAME } from "@/content/site";

const productionHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const siteConfig = {
  name: ORG_NAME,

  title: `${ORG_NAME} | NGO in Baramati, Maharashtra`,

  description:
    "Jagdamb Social Foundation works in education, healthcare, women empowerment, skill development, environment and humanitarian relief in Maharashtra.",

  // The live address. This one setting feeds link previews, canonical links,
  // the sitemap and structured data. See README.md, "Before going live".
  url: (
    process.env.NEXT_PUBLIC_SITE_URL ||
    (productionHost ? `https://jagdambfoundation.org/` : "https://jagdambfoundation.org/")
  ).replace(/\/+$/, ""),
};

/**
 * Metadata for one page: title, description, canonical link and share preview.
 * preview is the name of its 1200x630 picture in public/previews.
 */
export function pageMetadata({ title, description, path, preview, previewAlt }) {
  const fullTitle = path === "/" ? title : `${title} | ${ORG_NAME}`;
  const image = {
    url: `/previews/${preview}.jpg`,
    width: 1200,
    height: 630,
    type: "image/jpeg",
    alt: previewAlt,
  };

  return {
    title: { absolute: fullTitle },
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "en_IN",
      siteName: ORG_NAME,
      url: path,
      title: fullTitle,
      description,
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [image],
    },
  };
}
