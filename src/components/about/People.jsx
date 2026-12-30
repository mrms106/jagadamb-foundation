import Heading from "@/components/motion/Heading";
import InView from "@/components/motion/InView";
import PhotoCluster from "@/components/ui/PhotoCluster";
import { people, peoplePhotos } from "@/content/about";
import "./People.css";

/** The people the foundation works for. */
export default function People() {
  return (
    <section className="section" aria-labelledby="people-title">
      <div className="wrap split">
        <PhotoCluster {...peoplePhotos} />
        <div>
          <Heading id="people-title" text="Who the work *is for*" />
          <ul className="people">
            {people.map(({ title, text }) => (
              <InView as="li" effect="rule" key={title}>
                <h3>{title}</h3>
                <p>{text}</p>
              </InView>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
