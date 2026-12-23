
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";

import {
  FiChevronDown,
  FiMenu,
  FiX,
} from "react-icons/fi";

import { ORG_NAME, areas } from "@/lib/site";
import { socials } from "./socials";

import "./Navbar.css";

const links = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  {
    label: "Projects",
    href: "/projects",
    children: [
      ["All projects", "/projects"],
      ...areas.map(({ id, title }) => [title, `/projects#${id}`]),
    ],
  },
  { label: "CSR", href: "/csr" },
  { label: "Volunteer", href: "/volunteer" },
  { label: "Contact", href: "/contact" },
];

function SocialLinks({ className = "" }) {
  return (
    <ul className={`social-links ${className}`}>
      {socials.map(({ name, href, Icon, className: socialClass }) => (
        <li key={name}>
          <a
            href={href}
            className={`social-link ${socialClass}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${ORG_NAME} on ${name}`}
            title={name}
          >
            <Icon />
          </a>
        </li>
      ))}
    </ul>
  );
}

export default function Navbar() {
  const pathname = usePathname();

  const [menuOpen, setMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const [scrolled, setScrolled] = useState(false);

  const closeAll = () => {
    setMenuOpen(false);
    setOpenDropdown(null);
  };

  const isActive = (href) =>
    href === "/"
      ? pathname === "/"
      : pathname === href || pathname.startsWith(`${href}/`);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 15);
    };

    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        closeAll();
      }
    };

    const desktop = window.matchMedia("(min-width: 1151px)");

    onScroll();

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("keydown", onKeyDown);
    desktop.addEventListener("change", closeAll);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("keydown", onKeyDown);
      desktop.removeEventListener("change", closeAll);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <>
      <header className={`site-header ${scrolled ? "scrolled" : ""}`}>
        <nav className="navbar" aria-label="Main navigation">

          {/* BRAND */}
          <Link
            href="/"
            className="brand"
            onClick={closeAll}
            aria-label={`${ORG_NAME} home`}
          >
            <Image
              className="brand-logo"
              src="/emblem.png"
              alt=""
              width={87}
              height={84}
              loading="eager"
            />

            <span className="brand-text">
              <span className="brand-name">
                Jagdamb
                <br />
                Social Foundation
              </span>

              <span className="brand-tagline">
                Education <i>|</i> Empowerment <i>|</i> Social Development
              </span>
            </span>
          </Link>

          {/* DESKTOP / MOBILE NAVIGATION */}
          <div
            id="main-menu"
            className={`nav-menu ${menuOpen ? "open" : ""}`}
          >
            <ul className="nav-list">
              {links.map(({ label, href, children }, index) => (
                <li
                  key={label}
                  style={{ "--i": index }}
                  className={[
                    children ? "has-dropdown" : "",
                    openDropdown === label ? "expanded" : "",
                  ]
                    .filter(Boolean)
                    .join(" ")}
                >
                  {children ? (
                    <>
                      <button
                        type="button"
                        className={`nav-link ${
                          isActive(href) ? "active" : ""
                        }`}
                        aria-expanded={openDropdown === label}
                        onClick={() =>
                          setOpenDropdown(
                            openDropdown === label ? null : label
                          )
                        }
                      >
                        <span>{label}</span>

                        <FiChevronDown className="chevron" />
                      </button>

                      <div className="dropdown">
                        <ul>
                          {children.map(([text, url]) => (
                            <li key={url}>
                              <Link
                                href={url}
                                className={
                                  pathname === url ? "dropdown-active" : ""
                                }
                                onClick={closeAll}
                              >
                                {text}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </>
                  ) : (
                    <Link
                      href={href}
                      className={`nav-link ${
                        isActive(href) ? "active" : ""
                      }`}
                      aria-current={
                        pathname === href ? "page" : undefined
                      }
                      onClick={closeAll}
                    >
                      {label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>

            {/* MOBILE SOCIAL LINKS */}
            <div className="mobile-social-area">
              <p>Connect With Us</p>
              <SocialLinks className="menu-social" />
            </div>
          </div>

          {/* MOBILE MENU BUTTON */}
          <button
            type="button"
            className={`menu-toggle ${menuOpen ? "menu-toggle-open" : ""}`}
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            aria-controls="main-menu"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <FiX /> : <FiMenu />}
          </button>
        </nav>
      </header>

      {/* MOBILE BACKDROP */}
      {menuOpen && (
        <button
          className="menu-backdrop"
          aria-label="Close navigation menu"
          onClick={closeAll}
        />
      )}

      {/* DESKTOP SOCIAL RAIL */}
      <SocialLinks className="social-rail" />
    </>
  );
}
