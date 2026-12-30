import Image from "next/image";
import CountUp from "@/components/motion/CountUp";
import ScrollScene from "@/components/motion/ScrollScene";
import { Ring } from "@/components/ui/PhotoCluster";
import SectionIntro from "@/components/ui/SectionIntro";
import { stops } from "@/content/relief";
import "./ReliefRoad.css";

/** The Relief page's scroll moment: a winding road with a stop for each effort. */
export default function ReliefRoad() {
  return (
    <section className="section" aria-labelledby="road-title">
      <div className="wrap">
        <SectionIntro
          center
          id="road-title"
          title="Down the road, *door to door*"
          text="What reached people during COVID-19."
        />
        <ScrollScene as="ol" className="road" from="start 75%" to="end 70%">
          {stops.map(({ value, plus, title, text, photo, focus }) => (
            <li key={title} data-step>
              <svg viewBox="0 0 200 400" preserveAspectRatio="none" aria-hidden="true">
                <path d="M100 0C100 90 185 110 185 200S100 310 100 400" />
                <path className="road-dash" d="M100 0C100 90 185 110 185 200S100 310 100 400" />
              </svg>
              <div className="road-photo cluster-circle">
                <div>
                  <Image
                    src={photo.image}
                    alt={photo.alt}
                    fill
                    sizes="(max-width: 700px) 60vw, 320px"
                    style={focus && { objectPosition: focus }}
                  />
                </div>
                <Ring />
              </div>
              <div className="road-text">
                <h3>
                  <span className="road-number">
                    <CountUp value={value} />
                    {plus && "+"}
                  </span>{" "}
                  {title}
                </h3>
                <p>{text}</p>
              </div>
            </li>
          ))}
        </ScrollScene>
      </div>
    </section>
  );
}
