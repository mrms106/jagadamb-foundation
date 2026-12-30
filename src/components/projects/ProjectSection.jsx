import { ArrowRight } from "lucide-react";
import CountUp from "@/components/motion/CountUp";
import Heading from "@/components/motion/Heading";
import InView from "@/components/motion/InView";
import Photo from "@/components/motion/Photo";
import SwipeRow from "@/components/motion/SwipeRow";
import Button from "@/components/ui/Button";
import BeforeAfter from "./BeforeAfter";
import "./ProjectSection.css";

/** One area of work: text, numbers, before/after pairs and photos. */
export default function ProjectSection({ project }) {
  const { id, title, tagline, description, stats, facts, more, comparisons, photos } =
    project;

  return (
    <section id={id} className="project" aria-labelledby={`${id}-title`}>
      <div className="wrap">
        <div className="project-head">
          <div>
            <Heading id={`${id}-title`} text={title} />
            <p className="project-tagline">{tagline}</p>
          </div>
          <div>
            <p className="text">{description}</p>
            {stats.length > 0 && (
              <dl className="project-stats">
                {stats.map(({ label, value }) => (
                  <div key={label}>
                    <dt>{label}</dt>
                    <dd>
                      <CountUp value={value} />+
                    </dd>
                  </div>
                ))}
              </dl>
            )}
            {facts && (
              <ul className="project-facts">
                {facts.map((fact) => (
                  <InView as="li" effect="rule" key={fact}>
                    {fact}
                  </InView>
                ))}
              </ul>
            )}
            {more && (
              <div className="project-more">
                <Button href={more[1]} Icon={ArrowRight}>
                  {more[0]}
                </Button>
              </div>
            )}
          </div>
        </div>

        {comparisons?.map((pair) => (
          <BeforeAfter key={pair.title} {...pair} />
        ))}

        {photos && (
          <SwipeRow className="project-photos" aria-label={`Photos: ${title}`}>
            {photos.map(({ photo, caption }) => (
              <li key={caption}>
                <figure>
                  <Photo
                    photo={photo}
                    sizes="(max-width: 700px) 90vw, (max-width: 1240px) 45vw, 600px"
                  />
                  <figcaption>{caption}</figcaption>
                </figure>
              </li>
            ))}
          </SwipeRow>
        )}

        {!photos && !comparisons && (
          <div className="project-empty">
            <p>Would you like to support this work or be part of it?</p>
            <Button href="/contact">Talk to us</Button>
          </div>
        )}
      </div>
    </section>
  );
}
