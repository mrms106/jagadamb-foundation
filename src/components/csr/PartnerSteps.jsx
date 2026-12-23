import Heading from "@/components/motion/Heading";
import Photo from "@/components/motion/Photo";
import ScrollScene from "@/components/motion/ScrollScene";
import { partnerSteps } from "@/content/csr";
import { photos } from "@/content/photos";
import "./PartnerSteps.css";

/** The CSR page's scroll moment: each step is laid on top of the one before. */
export default function PartnerSteps() {
  return (
    <section className="section section-white" aria-labelledby="steps-title">
      <div className="wrap split">
        <Photo
          photo={photos.toiletBlock}
          sizes="(max-width: 900px) 90vw, 45vw"
          className="steps-photo"
        />
        <div>
          <Heading id="steps-title" text="How we can *begin*" />
          <ScrollScene as="ol" className="steps" from="start 82%" to="end 62%">
            {partnerSteps.map(({ title, text }) => (
              <li key={title} data-step>
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ScrollScene>
        </div>
      </div>
    </section>
  );
}
