import EnquiryForm from "@/components/forms/EnquiryForm";
import { volunteerFields } from "@/components/forms/fields";
import InView from "@/components/motion/InView";
import { ORG_NAME } from "@/content/site";
import VolunteerAside from "./VolunteerAside";
import "./VolunteerJoin.css";

export default function VolunteerJoin() {
  return (
    <section
      id="volunteer-form"
      className="section volunteer-section"
      aria-labelledby="form-title"
    >
      <div className="wrap volunteer-grid">
        <VolunteerAside />
        <InView>
          <EnquiryForm
            subject="New volunteer"
            fields={volunteerFields}
            consent={`I agree that ${ORG_NAME} may contact me about volunteering.`}
            submitLabel="Join as a volunteer"
          />
        </InView>
      </div>
    </section>
  );
}
