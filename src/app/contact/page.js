import { Mail, MapPin, Phone } from "lucide-react";
import EnquiryForm from "@/components/forms/EnquiryForm";
import { contactFields } from "@/components/forms/fields";
import PageHero from "@/components/ui/PageHero";
import Reveal from "@/components/ui/Reveal";
import { pageMetadata } from "@/lib/seo";
import { ORG_NAME, contact, mapLink, mapQuery } from "@/lib/site";
import communityPhoto from "@/assets/photos/hearing-aid.jpg";
import "./contact.css";

export const metadata = pageMetadata({
  title: "Contact Us",
  description: `Contact Jagdamb Social Foundation in Baramati. Call ${contact.phone}, send an email or write to us about volunteering, CSR and support.`,
  path: "/contact",
});

const ways = [
  { Icon: Phone, label: "Call us", value: contact.phone, href: contact.phoneHref },
  {
    Icon: Mail,
    label: "Email us",
    value: contact.email,
    href: `mailto:${contact.email}`,
  },
  {
    Icon: MapPin,
    label: "Visit us",
    value: contact.address,
    href: mapLink,
    newTab: true,
  },
];

export default function ContactPage() {
  return (
    <main id="main-content">
      <PageHero
        name="Contact Us"
        path="/contact"
        eyebrow="Contact us"
        title="Let us"
        accent="talk."
        lead="To volunteer, partner with us or ask for support, call, email or send a message."
        image={communityPhoto}
        alt="Large group photographed at a free hearing aid distribution programme"
      />

      <section className="contact-ways" aria-label="Contact details">
        <ul className="page-wrap">
          {ways.map(({ Icon, label, value, href, newTab }) => (
            <li key={label}>
              <a
                href={href}
                {...(newTab && { target: "_blank", rel: "noopener noreferrer" })}
              >
                <span className="contact-icon" aria-hidden="true">
                  <Icon size={24} />
                </span>
                <span>
                  <strong>{label}</strong>
                  <span className="contact-value">{value}</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section className="page-section" aria-labelledby="message-title">
        <div className="page-wrap contact-grid">
          <Reveal>
            <h2 id="message-title" className="page-title">
              Send a <em>message</em>
            </h2>
            <div className="contact-map">
              <iframe
                title={`Map showing ${contact.address}`}
                src={`https://maps.google.com/maps?q=${mapQuery}&z=14&output=embed`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </Reveal>
          <Reveal delay={120}>
            <EnquiryForm
              subject="Website message"
              fields={contactFields}
              consent={`I agree that ${ORG_NAME} may contact me about this message.`}
              submitLabel="Send message"
            />
          </Reveal>
        </div>
      </section>
    </main>
  );
}
