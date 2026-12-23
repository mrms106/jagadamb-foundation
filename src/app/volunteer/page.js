import EnquiryForm from "@/components/forms/EnquiryForm";
import { volunteerFields } from "@/components/forms/fields";
import PageHero from "@/components/ui/PageHero";
import Reveal from "@/components/ui/Reveal";
import { pageMetadata } from "@/lib/seo";
import { ORG_NAME, areas, contact } from "@/lib/site";
import plantationPhoto from "@/assets/photos/plantation.jpg";
import "./volunteer.css";

export const metadata = pageMetadata({
  title: "Become a Volunteer",
  description:
    "Volunteer with Jagdamb Social Foundation in education, environment, healthcare, skill development, women empowerment and relief work. Fill in the form to join.",
  path: "/volunteer",
});

export default function VolunteerPage() {
  return (
    <main id="main-content">
      <PageHero
        name="Volunteer"
        path="/volunteer"
        eyebrow="Volunteer with us"
        title="Give your time."
        accent="Do Seva."
        lead="Tell us how you would like to help. It takes about two minutes."
        image={plantationPhoto}
        alt="Rows of young saplings on open land with trees behind"
      >
        <a href="#volunteer-form" className="page-btn">
          Fill in the form
        </a>
      </PageHero>

      <section
        id="volunteer-form"
        className="page-section volunteer-section"
        aria-labelledby="form-title"
      >
        <div className="page-wrap volunteer-grid">
          <Reveal className="volunteer-aside">
            <h2 id="form-title" className="page-title">
              Join as a <em>volunteer</em>
            </h2>
            <p className="page-text">You can help in any of these areas:</p>
            <ul>
              {areas.map((area) => (
                <li key={area.id}>
                  <strong>{area.title}</strong>
                  <span>{area.tagline}</span>
                </li>
              ))}
            </ul>
            <p className="page-text">
              Have a question first? Call{" "}
              <a href={contact.phoneHref}>{contact.phone}</a>.
            </p>
          </Reveal>

          <Reveal delay={120}>
            <EnquiryForm
              subject="New volunteer"
              fields={volunteerFields}
              consent={`I agree that ${ORG_NAME} may contact me about volunteering.`}
              submitLabel="Join as a volunteer"
            />
          </Reveal>
        </div>
      </section>
    </main>
  );
}
