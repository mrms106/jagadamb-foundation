import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import InView from "@/components/motion/InView";
import SectionIntro from "@/components/ui/SectionIntro";
import { areas } from "@/content/site";
import "./AreaList.css";

export default function AreaList() {
  return (
    <section className="section" aria-labelledby="areas-title">
      <div className="wrap">
        <SectionIntro id="areas-title" title="Six areas, *one purpose*" />
        <ul>
          {areas.map(({ id, title, tagline, description }) => (
            <InView as="li" effect="rule" key={id}>
              <Link href={`/projects#${id}`} className="area-row">
                <h3>{title}</h3>
                <span>
                  <strong>{tagline}</strong>
                  {description}
                </span>
                <ArrowUpRight size={26} aria-hidden="true" />
              </Link>
            </InView>
          ))}
        </ul>
      </div>
    </section>
  );
}
