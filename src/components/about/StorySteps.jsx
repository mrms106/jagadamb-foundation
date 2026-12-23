import Heading from "@/components/motion/Heading";
import ScrollScene from "@/components/motion/ScrollScene";
import { story } from "@/content/about";
import "./StorySteps.css";

/** The About page's scroll moment: the story unfolds one word at a time. */
export default function StorySteps() {
  return (
    <section className="section" aria-labelledby="story-title">
      <div className="wrap story">
        <div className="story-heading">
          <Heading id="story-title" text="Why we *exist*" />
        </div>
        <ScrollScene as="ol" className="story-steps" from="start 78%" to="end 62%">
          {story.map(({ word, meaning, text }) => (
            <li key={meaning} data-step>
              <h3>
                <span className="story-word" lang="mr">
                  {word}
                </span>{" "}
                {meaning}
              </h3>
              <p>{text}</p>
            </li>
          ))}
        </ScrollScene>
      </div>
    </section>
  );
}
