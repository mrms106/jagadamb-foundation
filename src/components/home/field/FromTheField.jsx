import Photo from "@/components/motion/Photo";
import SwipeRow from "@/components/motion/SwipeRow";
import SectionIntro from "@/components/ui/SectionIntro";
import { fieldPhotos } from "@/content/home";
import "./FromTheField.css";

/** Four photos of the foundation's own work. On phones they are swiped. */
export default function FromTheField() {
  return (
    <section className="field" aria-labelledby="field-title">
      <div className="wrap">
        <SectionIntro center id="field-title" title="Seen *on the ground*" />
        <SwipeRow className="field-grid" aria-labelledby="field-title">
          {fieldPhotos.map(({ photo, caption }) => (
            <li key={caption}>
              <figure>
                <Photo photo={photo} sizes="(max-width: 950px) 90vw, 50vw" />
                <figcaption>{caption}</figcaption>
              </figure>
            </li>
          ))}
        </SwipeRow>
      </div>
    </section>
  );
}
