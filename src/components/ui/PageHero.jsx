import Image from "next/image";
import Link from "next/link";
import { siteConfig, toJsonLd } from "@/lib/seo";
import "./pages.css";

/** Top of every inner page: breadcrumb, heading, short intro and a photo. */
export default function PageHero({
  name,
  path,
  eyebrow,
  title,
  accent,
  lead,
  image,
  alt,
  children,
}) {
  const breadcrumbs = {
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
  };

  return (
    <section className="page-hero">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: toJsonLd(breadcrumbs) }}
      />
      <div className="page-wrap page-hero-grid">
        <div className="page-hero-copy">
          <nav aria-label="Breadcrumb" className="page-crumbs">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{name}</span>
          </nav>
          <p className="page-eyebrow">{eyebrow}</p>
          <h1>
            {title} <em>{accent}</em>
          </h1>
          <p className="page-lead">{lead}</p>
          {children && <div className="page-actions">{children}</div>}
        </div>

        <div className="page-hero-photo">
          <div className="page-hero-frame">
            <Image
              src={image}
              alt={alt}
              fill
              preload
              sizes="(max-width: 900px) 100vw, 46vw"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
