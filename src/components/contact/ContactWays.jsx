import { Mail, MapPin, Phone } from "lucide-react";
import { contact, mapLink } from "@/content/site";
import "./ContactWays.css";

const ways = [
  { Icon: Phone, label: "Call us", value: contact.phone, href: contact.phoneHref },
  { Icon: Mail, label: "Email us", value: contact.email, href: `mailto:${contact.email}` },
  { Icon: MapPin, label: "Visit us", value: contact.address, href: mapLink, newTab: true },
];

export default function ContactWays() {
  return (
    <section className="contact-ways" aria-label="Contact details">
      <ul className="wrap">
        {ways.map(({ Icon, label, value, href, newTab }) => (
          <li key={label}>
            <a
              href={href}
              {...(newTab && { target: "_blank", rel: "noopener noreferrer" })}
            >
              <Icon size={26} aria-hidden="true" />
              <span>
                <strong>{label}</strong>
                <span className="contact-value">{value}</span>
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
