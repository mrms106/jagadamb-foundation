import ScrollScene from "@/components/motion/ScrollScene";
import SectionIntro from "@/components/ui/SectionIntro";
import { checks } from "@/content/health";
import "./HeartLine.css";

/**
 * The Health page's scroll moment: a heartbeat that draws itself, with one
 * check at every beat. It runs across on large screens and down on small ones.
 */
export default function HeartLine() {
  return (
    <section className="section section-white heart" aria-labelledby="checks-title">
      <div className="wrap">
        <SectionIntro
          id="checks-title"
          title="What a *screening* looks at"
          text="Jagdamb Arogya is the foundation's health screening programme. It looks for early signs of heart disease, high blood pressure, diabetes, and breast and oral cancer."
        />
        <ScrollScene as="ol" className="heart-line" from="start 82%" to="end 62%">
          {checks.map(({ title, text }) => (
            <li key={title} data-step>
              <svg className="beat-across" viewBox="0 0 200 200" preserveAspectRatio="none" aria-hidden="true">
                <path d="M0 100h70l12-14 12 14h6l8 16 14-104 18 136 12-48h48" />
              </svg>
              <svg className="beat-down" viewBox="0 0 200 200" preserveAspectRatio="none" aria-hidden="true">
                <path d="M100 0v20l14 8-14 8v6l-16 6 104 10-136 12 48 10v120" />
              </svg>
              <div>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            </li>
          ))}
        </ScrollScene>
        <p className="heart-note">
          <strong>A screening is a first look, not a diagnosis.</strong> Please take
          any result, pain or worry to a doctor. In an emergency, call 108.
        </p>
      </div>
    </section>
  );
}
