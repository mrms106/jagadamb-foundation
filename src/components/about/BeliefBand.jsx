import ScrollScene from "@/components/motion/ScrollScene";
import { belief } from "@/content/about";
import "./BeliefBand.css";

/** The foundation's belief. Its words light up while scrolling. */
export default function BeliefBand() {
  return (
    <section className="belief" aria-label="Our belief">
      <ScrollScene as="p" className="wrap belief-text" from="start 80%" to="end 55%">
        {belief.split("*").map((part, index) => {
          const Part = index % 2 ? "em" : "span";
          return (
            <Part key={index}>
              {part.split(/(?<=\s)/).map((word, wordIndex) => (
                <span key={wordIndex} data-step>
                  {word}
                </span>
              ))}
            </Part>
          );
        })}
      </ScrollScene>
    </section>
  );
}
