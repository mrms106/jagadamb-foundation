import { ArrowRight } from "lucide-react";
import InView from "@/components/motion/InView";
import Button from "@/components/ui/Button";
import PhotoCluster from "@/components/ui/PhotoCluster";
import SectionIntro from "@/components/ui/SectionIntro";
import { careAndRelief } from "@/content/home";
import "./CareAndRelief.css";

/** Leads from the homepage to the Health and Relief pages. */
export default function CareAndRelief() {
  return (
    <section className="section section-white care" aria-labelledby="care-title">
      <div className="wrap">
        <SectionIntro
          id="care-title"
          title="In sickness, hunger and flood, *people come first*"
        />
        <div className="care-stories">
          {careAndRelief.map(({ title, text, link, photos }, index) => (
            <article key={title}>
              <PhotoCluster {...photos} flip={index % 2 === 1} />
              <InView>
                <h3>{title}</h3>
                <p>{text}</p>
                <Button href={link[1]} variant="plain" Icon={ArrowRight}>
                  {link[0]}
                </Button>
              </InView>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
