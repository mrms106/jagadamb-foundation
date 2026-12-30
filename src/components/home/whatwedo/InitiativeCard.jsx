import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import InView from "@/components/motion/InView";

/** One area in its own colour. The areas slide over each other while scrolling. */
export default function InitiativeCard({ theme, title, subtitle, text, photo, link }) {
  return (
    <article className={`initiative initiative-${theme}`}>
      <div className="initiative-text">
        <h3>
          {title} <span>{subtitle}</span>
        </h3>
        <p>{text}</p>
        <Link href={link[1]} className="initiative-link">
          {link[0]}
          <span aria-hidden="true">
            <ArrowUpRight size={20} />
          </span>
        </Link>
      </div>
      <InView effect="sun" className="initiative-photo">
        <Image
          src={photo.image}
          alt={photo.alt}
          fill
          sizes="(max-width: 700px) 92vw, 46vw"
        />
      </InView>
    </article>
  );
}
