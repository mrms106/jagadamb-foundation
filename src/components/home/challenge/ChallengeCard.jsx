import Heading from "@/components/motion/Heading";
import Photo from "@/components/motion/Photo";

/** Photo on one side, text on the other. Every second card is mirrored in CSS. */
export default function ChallengeCard({ title, text, photo }) {
  return (
    <article className="challenge-card">
      <Photo photo={photo} sizes="(max-width: 700px) 92vw, 48vw" />
      <div className="challenge-text">
        <Heading as="h3" text={title} className="challenge-title" />
        <p>{text}</p>
      </div>
    </article>
  );
}
