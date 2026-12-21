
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

import { FiArrowUpRight } from "react-icons/fi";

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
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="footer-top-border" />

      <div className="footer-container">

        {/* Main footer content */}
        <div className="footer-main-grid">

          {/* Foundation brand */}
          <div className="footer-brand-block">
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

          {/* Quick navigation */}
          <div className="footer-link-block">
            <h3 className="footer-heading">Quick Links</h3>

            <ul>
              {quickLinks.map(([label, href]) => (
                <li key={href}>
                  <Link href={href}>
                    <FiArrowUpRight />
                    {label}
                  </Link>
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
                  <Link href={href}>
                    <FiArrowUpRight />
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Map */}
          <div className="footer-map-block">
            <h3 className="footer-heading">Find Us</h3>

            <p className="footer-map-description">
              Connect with Jagadamb Foundation and explore our location.
            </p>

            <div className="footer-map-frame">
              <iframe
                title="Jagadamb Foundation location on Google Maps"
                src="https://maps.google.com/maps?q=Jagadamb%20Foundation&t=&z=13&ie=UTF8&iwloc=&output=embed"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>

            <a
              href="https://www.google.com/maps/search/?api=1&query=Jagadamb+Foundation"
              target="_blank"
              rel="noopener noreferrer"
              className="footer-directions-link"
            >
              View Directions
              <FiArrowUpRight />
            </a>
          </div>
        </div>

        {/* Contact row */}
        <div className="footer-contact-row">

          <a href="tel:+919876543210" className="footer-contact-item">
            <span className="footer-contact-icon">
              <FaPhoneAlt />
            </span>

            <span>
              <small>Call Us</small>
              <strong>+91 98765 43210</strong>
            </span>
          </a>

          <a
            href="mailto:info@jagadambfoundation.org"
            className="footer-contact-item"
          >
            <span className="footer-contact-icon">
              <FaEnvelope />
            </span>

            <span>
              <small>Email Us</small>
              <strong>info@jagadambfoundation.org</strong>
            </span>
          </a>

          <a
            href="https://www.google.com/maps/search/?api=1&query=Jagadamb+Foundation"
            target="_blank"
            rel="noopener noreferrer"
            className="footer-contact-item"
          >
            <span className="footer-contact-icon">
              <FaMapMarkerAlt />
            </span>

            <span>
              <small>Location</small>
              <strong>Jagadamb Foundation</strong>
            </span>
          </a>
        </div>

      </div>

      {/* Copyright bar */}
      <div className="footer-bottom">
        <div className="footer-bottom-inner">
          <p>
            © {year} Jagadamb Foundation. All rights reserved.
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
