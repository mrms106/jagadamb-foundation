import Heading from "@/components/motion/Heading";
import Photo from "@/components/motion/Photo";
import { photos } from "@/content/photos";
import "./Inspiration.css";

export default function Inspiration() {
  return (
    <section className="section section-white" aria-labelledby="inspiration-title">
      <div className="wrap split">
        <Photo
          photo={photos.community}
          sizes="(max-width: 900px) 90vw, 45vw"
          className="inspiration-photo"
        />
        <div>
          <Heading id="inspiration-title" text="Inspired by Hon. MP *Dr. Amol Kolhe*" />
          <p className="text inspiration-text">
            Seva is not just an intention; it is the willingness to step
            forward, engage with people and work towards lasting change.
          </p>
        </div>
      </div>
    </section>
  );
}
