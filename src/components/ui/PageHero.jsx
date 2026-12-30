import Image from "next/image";
import Heading from "@/components/motion/Heading";
import InView from "@/components/motion/InView";
import Breadcrumbs from "./Breadcrumbs";
import "./PageHero.css";

/** Top of every inner page: breadcrumb, heading, short intro and a photo. */
export default function PageHero({ name, path, title, lead, photo, children }) {
  return (
    <section className="page-hero">
      <div className="wrap page-hero-grid">
        <div>
          <Breadcrumbs name={name} path={path} />
          <Heading as="h1" text={title} onLoad className="title page-hero-title" />
          <p className="page-hero-lead">{lead}</p>
          {children && <div className="button-row page-hero-actions">{children}</div>}
        </div>

        <InView effect="sun" className="page-hero-photo">
          <div className="page-hero-frame">
            <Image
              src={photo.image}
              alt={photo.alt}
              fill
              preload
              sizes="(max-width: 900px) 90vw, 46vw"
            />
          </div>
        </InView>
      </div>
    </section>
  );
}
