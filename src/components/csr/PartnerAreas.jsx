import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import SectionIntro from "@/components/ui/SectionIntro";
import { areas } from "@/content/site";
import "./PartnerAreas.css";

export default function PartnerAreas() {
  return (
    <section className="section" aria-labelledby="partner-title">
      <div className="wrap">
        <SectionIntro id="partner-title" title="Where you can *partner*" />
        <ul className="partner-areas">
          {areas.map(({ id, title, description }) => (
            <li key={id}>
              <Link href={`/projects#${id}`} className="partner-area">
                <h3>{title}</h3>
                <p>{description}</p>
                <span>
                  See the work <ArrowUpRight size={18} aria-hidden="true" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
