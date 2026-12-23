import { contact } from "@/content/site";
import { socials } from "@/content/socials";
import { siteConfig } from "./seo";

// Structured data. Only facts that are also shown on the site belong here.

const organizationId = `${siteConfig.url}/#organization`;

export const siteSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "NGO",
      "@id": organizationId,
      name: siteConfig.name,
      alternateName: "जगदंब प्रतिष्ठान",
      url: siteConfig.url,
      logo: `${siteConfig.url}/logo.png`,
      description: siteConfig.description,
      email: contact.email,
      telephone: contact.phone,
      address: {
        "@type": "PostalAddress",
        streetAddress: contact.address,
        addressLocality: contact.locality,
        addressRegion: contact.region,
        addressCountry: "IN",
      },
      ...(socials.length && { sameAs: socials.map(({ href }) => href) }),
    },
    {
      "@type": "WebSite",
      "@id": `${siteConfig.url}/#website`,
      name: siteConfig.name,
      url: siteConfig.url,
      inLanguage: "en-IN",
      publisher: { "@id": organizationId },
    },
  ],
};

export const breadcrumbSchema = (name, path) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.url },
    {
      "@type": "ListItem",
      position: 2,
      name,
      item: `${siteConfig.url}${path}`,
    },
  ],
});
