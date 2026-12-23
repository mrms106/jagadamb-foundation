import PageMain from "@/components/layout/PageMain";
import Heading from "@/components/motion/Heading";
import Button from "./Button";
import "./MessagePage.css";

/** A short centred message. Used by the thank-you and "not found" pages. */
export default function MessagePage({ title, mark, buttons, children }) {
  return (
    <PageMain className="message-page" line={false}>
      <div className="wrap">
        {mark}
        <Heading as="h1" text={title} onLoad />
        <p className="text">{children}</p>
        <div className="button-row">
          {buttons.map(({ label, href }, index) => (
            <Button key={href} href={href} variant={index ? "plain" : "solid"}>
              {label}
            </Button>
          ))}
        </div>
      </div>
    </PageMain>
  );
}
