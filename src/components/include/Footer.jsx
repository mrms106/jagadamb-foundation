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

import { FiArrowUpRight, FiArrowRight } from "react-icons/fi";

import "./Footer.css";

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
  ["Empowerment", "/our-work/empowerment"],
  ["Social Development", "/our-work/social-development"],
  ["Community Welfare", "/our-work/community-welfare"],
  ["Volunteer", "/get-involved/volunteer"],
];

export default function Footer() {
  const year = 2026;

  return (
    <footer className="site-footer">

      <div className="footer-container">

        {/* Brand & Map Top Area */}
        <div className="footer-intro">

          <div className="footer-brand-area">
            <Link href="/" className="footer-brand">
              <Image
                src="https://res.cloudinary.com/dabeszxyj/image/upload/v1797839043/jagdamb_pratishatan_logo_jeaqrg.jpg"
                alt="Jagadamb Foundation logo"
                width={90}
                height={90}
                className="footer-logo"
              />

              <span className="footer-brand-title">
                Jagadamb
                <br />
                Foundation
              </span>
            </Link>

            <p className="footer-description">
              Jagadamb Foundation is committed to education,
              empowerment, and social development, supporting
              initiatives that contribute to stronger and more
              inclusive communities.
            </p>
          </div>

          <div className="footer-location-area">
            <div>
              <span className="footer-location-label">
                CONNECT WITH US
              </span>

              <h3>
                Together, we can
                <br />
                <span>make a difference.</span>
              </h3>

              <a
                href="https://www.google.com/maps/search/?api=1&query=Jagadamb+Foundation"
                target="_blank"
                rel="noopener noreferrer"
                className="footer-location-button"
              >
                Find Our Location
                <span>
                  <FiArrowRight />
                </span>
              </a>
            </div>

            <div className="footer-map-frame">
              <iframe
                title="Jagadamb Foundation location on Google Maps"
                src="https://maps.google.com/maps?q=Jagadamb%20Foundation&t=&z=13&ie=UTF8&iwloc=&output=embed"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </div>

        </div>

        <div className="footer-divider" />

        {/* Four Column Navigation */}
        <div className="footer-main-grid">

          {/* Navigation */}
          <div className="footer-link-block">
            <h3 className="footer-heading">Navigation</h3>

            <ul>
              {quickLinks.map(([label, href]) => (
                <li key={href}>
                  <Link href={href}>{label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Programs */}
          <div className="footer-link-block">
            <h3 className="footer-heading">Our Initiatives</h3>

            <ul>
              {programs.map(([label, href]) => (
                <li key={href}>
                  <Link href={href}>{label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Social Connect */}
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
                  aria-label={`Jagadamb Foundation on ${name}`}
                  title={name}
                >
                  <Icon />
                </a>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div className="footer-contact-block">
            <h3 className="footer-heading">Contact Us</h3>

            <a href="tel:+919876543210" className="footer-contact-link">
              <FaPhoneAlt />
              <span>+91 98765 43210</span>
            </a>

            <a
              href="mailto:info@jagadambfoundation.org"
              className="footer-contact-link"
            >
              <FaEnvelope />
              <span>info@jagadambfoundation.org</span>
            </a>

            <a
              href="https://www.google.com/maps/search/?api=1&query=Jagadamb+Foundation"
              target="_blank"
              rel="noopener noreferrer"
              className="footer-contact-link"
            >
              <FaMapMarkerAlt />
              <span>Jagadamb Foundation</span>
            </a>
          </div>

        </div>

        <div className="footer-divider footer-bottom-divider" />

        {/* Bottom Bar */}
        <div className="footer-bottom">

          <p>
            © {year} Jagadamb Foundation. All rights reserved.
          </p>

          <div className="footer-legal-links">
            <Link href="/privacy-policy">Privacy Policy</Link>
            <span />
            <Link href="/terms-and-conditions">
              Terms & Conditions
            </Link>
          </div>

          <p className="footer-credit">
            Education <span>·</span> Empowerment <span>·</span> Social Development
          </p>

        </div>

      </div>

    </footer>
  );
}