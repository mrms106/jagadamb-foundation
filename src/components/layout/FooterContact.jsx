import { Mail, MapPin, Phone } from "lucide-react";
import { contact, mapLink } from "@/content/site";

export default function FooterContact() {
  return (
    <address>
      <h2 className="footer-heading">Contact</h2>
      <ul>
        <li>
          <a href={contact.phoneHref} className="footer-link">
            <Phone size={16} aria-hidden="true" />
            {contact.phone}
          </a>
        </li>
        <li>
          <a href={`mailto:${contact.email}`} className="footer-link">
            <Mail size={16} aria-hidden="true" />
            {contact.email}
          </a>
        </li>
        <li>
          <a
            href={mapLink}
            target="_blank"
            rel="noopener noreferrer"
            className="footer-link"
          >
            <MapPin size={16} aria-hidden="true" />
            {contact.address}
          </a>
        </li>
      </ul>
    </address>
  );
}
