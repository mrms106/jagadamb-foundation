import { ArrowRight, Phone } from "lucide-react";
import Heading from "@/components/motion/Heading";
import { contact } from "@/content/site";
import Button from "./Button";
import "./AskUs.css";

/** The last section of a page: a question, the phone number and the form. */
export default function AskUs({ id, title, children }) {
  return (
    <section className="section section-cream ask-us" aria-labelledby={id}>
      <div className="wrap">
        <Heading id={id} text={title} />
        <p className="text">{children}</p>
        <div className="button-row">
          <Button href={contact.phoneHref} Icon={Phone}>
            Call {contact.phone}
          </Button>
          <Button href="/contact" variant="plain" Icon={ArrowRight}>
            Write to us
          </Button>
        </div>
      </div>
    </section>
  );
}
