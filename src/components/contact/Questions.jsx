import { ArrowRight, Plus } from "lucide-react";
import Link from "next/link";
import InView from "@/components/motion/InView";
import SectionIntro from "@/components/ui/SectionIntro";
import { questions } from "@/content/questions";
import "./Questions.css";

/** Short answers that open with a tap. They also work without scripts. */
export default function Questions() {
  return (
    <section className="section section-cream" aria-labelledby="questions-title">
      <div className="wrap questions">
        <SectionIntro id="questions-title" title="Good to *know*" />
        <div>
          {questions.map(({ question, answer, link: [label, href] }) => (
            <InView effect="rule" key={question}>
              <details className="question" name="questions">
                <summary>
                  <h3>{question}</h3>
                  <Plus size={24} aria-hidden="true" />
                </summary>
                <p>{answer}</p>
                <Link href={href}>
                  {label}
                  <ArrowRight size={18} aria-hidden="true" />
                </Link>
              </details>
            </InView>
          ))}
        </div>
      </div>
    </section>
  );
}
