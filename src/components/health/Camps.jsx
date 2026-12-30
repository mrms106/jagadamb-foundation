import Heading from "@/components/motion/Heading";
import InView from "@/components/motion/InView";
import PhotoCluster from "@/components/ui/PhotoCluster";
import { campPhotos, camps } from "@/content/health";
import "./Camps.css";

/** The health camps held so far. */
export default function Camps() {
  return (
    <section className="section section-white" aria-labelledby="camps-title">
      <div className="wrap camps">
        <div className="camps-side">
          <Heading id="camps-title" text="Camps *held so far*" />
          <PhotoCluster {...campPhotos} className="camps-photos" />
        </div>
        <ul>
          {camps.map(({ title, text }) => (
            <InView as="li" effect="rule" key={title} className="camp">
              <h3>{title}</h3>
              <p>{text}</p>
            </InView>
          ))}
        </ul>
      </div>
    </section>
  );
}
