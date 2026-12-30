import ScrollScene from "@/components/motion/ScrollScene";
import SectionIntro from "@/components/ui/SectionIntro";
import { places } from "@/content/about";
import "./Places.css";

/** Places the work has reached. Each name fills with colour while scrolling. */
export default function Places() {
  return (
    <section id="places" className="section section-cream" aria-labelledby="places-title">
      <div className="wrap">
        <SectionIntro id="places-title" title="Where the work *has reached*" />
        <ScrollScene as="ul" className="places" from="start 82%" to="end 66%">
          {places.map(({ name, text }) => (
            <li key={name} data-step>
              <h3>
                <span>{name}</span>
              </h3>
              <p>{text}</p>
            </li>
          ))}
        </ScrollScene>
      </div>
    </section>
  );
}
