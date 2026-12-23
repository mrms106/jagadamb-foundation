import Heading from "@/components/motion/Heading";
import "./SectionIntro.css";

/** A section heading with an optional line of text under it. */
export default function SectionIntro({ id, title, text, center = false }) {
  return (
    <div className={`section-intro ${center ? "section-intro-center" : ""}`}>
      <Heading id={id} text={title} />
      {text && <p className="text">{text}</p>}
    </div>
  );
}
