import Photo from "@/components/motion/Photo";
import SectionIntro from "@/components/ui/SectionIntro";
import { fieldPhotos } from "@/content/home";
import "./FromTheField.css";

/** Four photos of the foundation's own work. */
export default function FromTheField() {
  return (
    <section className="field" aria-labelledby="field-title">
      <div className="wrap">
        <SectionIntro center id="field-title" title="Seen *on the ground*" />
        <ul className="field-grid">
          {fieldPhotos.map(({ photo, caption }) => (
            <li key={caption}>
              <figure>
                <Photo photo={photo} sizes="(max-width: 950px) 90vw, 50vw" />
                <figcaption>{caption}</figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
