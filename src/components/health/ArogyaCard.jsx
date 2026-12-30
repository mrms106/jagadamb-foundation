import Image from "next/image";
import Heading from "@/components/motion/Heading";
import ScrollScene from "@/components/motion/ScrollScene";
import { cardUses } from "@/content/health";
import "./ArogyaCard.css";

/**
 * A drawing of the Arogya Card that turns over while scrolling, and what the
 * card is for. It never shows a person's details.
 */
export default function ArogyaCard() {
  return (
    <section className="section card-section" aria-labelledby="card-title">
      <ScrollScene className="wrap split" from="start 70%" to="center 48%">
        <figure className="card-stage">
          <div className="card-turn" aria-hidden="true">
            <div className="card-front">
              <Image src="/logo-small.png" alt="" width={86} height={86} unoptimized />
              <p>
                Jagdamb
                <br />
                Arogya Card
              </p>
              <span className="card-lines" />
              <CodeDrawing />
            </div>
            <div className="card-back" />
          </div>
          <figcaption>A drawing of the card, not a real one.</figcaption>
        </figure>
        <div>
          <Heading id="card-title" text="A card that *remembers* for you" />
          <p className="text card-lead">
            The Jagdamb Arogya Card was made so that a family&apos;s health details
            are not lost between one doctor and the next.
          </p>
          <ul className="card-uses">
            {cardUses.map(({ title, text }) => (
              <li key={title} data-step>
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </ScrollScene>
    </section>
  );
}

/** Looks like a QR code, but holds nothing and can't be scanned. */
function CodeDrawing() {
  const dots = "1011010 0110011 1100101 0011110 1010011 0101100 1101011".split(" ");
  return (
    <svg className="card-code" viewBox="0 0 7 7">
      {dots.flatMap((row, y) =>
        [...row].map(
          (dot, x) =>
            dot === "1" && <circle key={`${x}-${y}`} cx={x + 0.5} cy={y + 0.5} r="0.42" />
        )
      )}
    </svg>
  );
}
