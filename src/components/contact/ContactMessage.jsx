import EnquiryForm from "@/components/forms/EnquiryForm";
import { contactFields } from "@/components/forms/fields";
import Heading from "@/components/motion/Heading";
import InView from "@/components/motion/InView";
import MapCard from "@/components/ui/MapCard";
import { ORG_NAME } from "@/content/site";
import "./ContactMessage.css";

export default function ContactMessage() {
  return (
    <section className="section" aria-labelledby="message-title">
      <div className="wrap contact-grid">
        <div>
          <Heading id="message-title" text="Send a *message*" />
          <div className="contact-map">
            <MapCard />
          </div>
        </div>
        <InView>
          <EnquiryForm
            subject="Website message"
            fields={contactFields}
            consent={`I agree that ${ORG_NAME} may contact me about this message.`}
            submitLabel="Send message"
          />
        </InView>
      </div>
    </section>
  );
}
