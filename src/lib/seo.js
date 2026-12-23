import { ORG_NAME } from "./site";

const productionHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const siteConfig = {
  name: ORG_NAME,

  title: `${ORG_NAME} | NGO in Baramati, Maharashtra`,

  description:
    "Jagdamb Social Foundation works in education, healthcare, women empowerment, skill development, environment and humanitarian relief in Maharashtra.",

  // Set NEXT_PUBLIC_SITE_URL to the real domain when the site goes live.
  url:
    process.env.NEXT_PUBLIC_SITE_URL ||
    (productionHost ? `https://${productionHost}` : "http://localhost:3000"),

  logo: "/logo.png",
  shareImage: "/og.jpg",

  locale: "en_IN",
};

const shareImages = [
  {
    url: siteConfig.shareImage,
    width: 1200,
    height: 630,
    alt: `${ORG_NAME} logo beside a painted village school`,
  },
];

/** Metadata for one page, with its own canonical URL and share preview. */
export function pageMetadata({ title, description, path }) {
  const fullTitle = path === "/" ? title : `${title} | ${ORG_NAME}`;

  return {
    title: { absolute: fullTitle },
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: siteConfig.locale,
      siteName: ORG_NAME,
      url: path,
      title: fullTitle,
      description,
      images: shareImages,
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [siteConfig.shareImage],
    },
  };
}

/** Escapes "<" so the JSON is safe inside a script tag. */
export const toJsonLd = (data) =>
  JSON.stringify(data).replace(/</g, "\\u003c");
