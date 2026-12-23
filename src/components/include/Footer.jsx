import Link from "next/link";
import Image from "next/image";

import {
  FaInstagram,
  FaFacebookF,
  FaYoutube,
  FaLinkedinIn,
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
} from "react-icons/fa";

import { FiArrowRight } from "react-icons/fi";

import "./Footer.css";

const ORG_NAME = "Jagdamb Social Foundation";

// Replace these with the foundation's confirmed details before launch.
const contact = {
  phone: "+91 98765 43210",
  email: "info@jagadambfoundation.org",
  address: ORG_NAME,
};

const socials = [
  { name: "Instagram", href: "https://www.instagram.com/", Icon: FaInstagram },
  { name: "Facebook", href: "https://www.facebook.com/", Icon: FaFacebookF },
  { name: "YouTube", href: "https://www.youtube.com/", Icon: FaYoutube },
  { name: "LinkedIn", href: "https://www.linkedin.com/", Icon: FaLinkedinIn },
];

const quickLinks = [
  ["Home", "/"],
  ["About Us", "/about"],
  ["Our Work", "/our-work"],
  ["Impact", "/impact"],
  ["Updates", "/updates"],
  ["Contact", "/contact"],
];

const programs = [
  ["Education", "/our-work/education"],
  ["Environment", "/our-work/environment"],
  ["Healthcare", "/our-work/healthcare"],
  ["Women Empowerment & Skills", "/our-work/women-empowerment"],
  ["Humanitarian Relief", "/our-work/humanitarian-relief"],
  ["Volunteer", "/get-involved/volunteer"],
];

export default function Footer() {
  const year = new Date().getFullYear();
  const mapQuery = encodeURIComponent(contact.address);
  const mapLink = `https://www.google.com/maps/search/?api=1&query=${mapQuery}`;

  return (
    <footer className="site-footer">
      <div className="footer-container">
        {/* Brand & Map Top Area */}
        <div className="footer-intro">
          <div className="footer-brand-area">
            <Link href="/" className="footer-brand">
              <Image
                src="https://res.cloudinary.com/dabeszxyj/image/upload/v1797839043/jagdamb_pratishatan_logo_jeaqrg.jpg"
                alt={`${ORG_NAME} logo`}
                width={90}
                height={90}
                className="footer-logo"
              />

              <span className="footer-brand-title">
                Jagdamb
                <br />
                Social Foundation
              </span>
            </Link>

            <p className="footer-description">
              {ORG_NAME} works for education, healthcare, women
              empowerment, skill development, environmental conservation and
              humanitarian relief.
            </p>
          </div>

          <div className="footer-location-area">
            <div>
              <span className="footer-location-label">CONNECT WITH US</span>

              <h3>
                Together, we can
                <br />
                <span>make a difference.</span>
              </h3>

              <a
                href={mapLink}
                target="_blank"
                rel="noopener noreferrer"
                className="footer-location-button"
              >
                Find Our Location
                <span aria-hidden="true">
                  <FiArrowRight />
                </span>
              </a>
            </div>

            <div className="footer-map-frame">
              <iframe
                title={`${ORG_NAME} location on Google Maps`}
                src={`https://maps.google.com/maps?q=${mapQuery}&z=13&output=embed`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </div>
        </div>

        <div className="footer-divider" />

        {/* Navigation Columns */}
        <div className="footer-main-grid">
          <nav className="footer-link-block" aria-label="Footer navigation">
            <h3 className="footer-heading">Navigation</h3>

            <ul>
              {quickLinks.map(([label, href]) => (
                <li key={href}>
                  <Link href={href}>{label}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav className="footer-link-block" aria-label="Our initiatives">
            <h3 className="footer-heading">Our Initiatives</h3>

            <ul>
              {programs.map(([label, href]) => (
                <li key={href}>
                  <Link href={href}>{label}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="footer-social-block">
            <h3 className="footer-heading">Social Connect</h3>

            <p className="footer-social-description">
              Follow our journey and stay connected with our work.
            </p>

            <div className="footer-socials">
              {socials.map(({ name, href, Icon }) => (
                <a
                  key={name}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${ORG_NAME} on ${name}`}
                  title={name}
                >
                  <Icon />
                </a>
              ))}
            </div>
          </div>

          <div className="footer-contact-block">
            <h3 className="footer-heading">Contact Us</h3>

            <a
              href={`tel:${contact.phone.replace(/\s/g, "")}`}
              className="footer-contact-link"
            >
              <FaPhoneAlt aria-hidden="true" />
              <span>{contact.phone}</span>
            </a>

            <a
              href={`mailto:${contact.email}`}
              className="footer-contact-link"
            >
              <FaEnvelope aria-hidden="true" />
              <span>{contact.email}</span>
            </a>

            <a
              href={mapLink}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-contact-link"
            >
              <FaMapMarkerAlt aria-hidden="true" />
              <span>{contact.address}</span>
            </a>
          </div>
        </div>

        <div className="footer-divider footer-bottom-divider" />

        {/* Bottom Bar */}
        <div className="footer-bottom">
          <p>
            © {year} {ORG_NAME}. All rights reserved.
          </p>

          <div className="footer-legal-links">
            <Link href="/privacy-policy">Privacy Policy</Link>
            <span />
            <Link href="/terms-and-conditions">Terms & Conditions</Link>
          </div>

          <p className="footer-credit">
            Education <span>·</span> Empowerment <span>·</span> Social Development
          </p>
        </div>
      </div>
    </footer>
  );
}