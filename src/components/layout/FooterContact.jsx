import { Mail, MapPin, Phone } from "lucide-react";
import InView from "@/components/motion/InView";
import { contact, mapLink } from "@/content/site";

const ways = [
  { label: "Call", text: contact.phone, href: contact.phoneHref, Icon: Phone },
  { label: "Email", text: contact.email, href: `mailto:${contact.email}`, Icon: Mail },
  {
    label: "Visit",
    text: `${contact.address}, ${contact.region}`,
    href: mapLink,
    Icon: MapPin,
    newTab: true,
  },
];

/** Phone, email and address, one line each. */
export default function FooterContact() {
  return (
    <InView as="address" effect="footer" className="footer-contact">
      {ways.map(({ label, text, href, Icon, newTab }) => (
        <a
          key={label}
          href={href}
          {...(newTab && { target: "_blank", rel: "noopener noreferrer" })}
        >
          <Icon size={20} aria-hidden="true" />
          <span className="footer-way">{label}</span>
          <span className="footer-value">{text}</span>
        </a>
      ))}
    </InView>
  );
}
