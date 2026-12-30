"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { FiMenu, FiX } from "react-icons/fi";
import { Phone } from "lucide-react";
import Button from "@/components/ui/Button";
import { pages, projectLinks } from "@/content/navigation";
import { contact } from "@/content/site";
import { socials } from "@/content/socials";
import Brand from "./Brand";
import NavItem from "./NavItem";
import SocialLinks from "./SocialLinks";
import "./Navbar.css";

export default function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [projectsOpen, setProjectsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const closeAll = () => {
    setMenuOpen(false);
    setProjectsOpen(false);
  };

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1151px)");
    const onScroll = () => setScrolled(window.scrollY > 15);
    const onKeyDown = (event) => {
      if (event.key === "Escape") closeAll();
    };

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
          <Brand
            size={84}
            tagline="Education, empowerment and social development"
            onClick={closeAll}
          />

          <div id="main-menu" className={`nav-menu ${menuOpen ? "open" : ""}`}>
            <ul className="nav-list">
              {pages.map((page, index) => (
                <NavItem
                  key={page.href}
                  {...page}
                  turn={index}
                  links={page.href === "/projects" ? projectLinks : undefined}
                  isActive={pathname === page.href}
                  isExpanded={projectsOpen}
                  onToggle={() => setProjectsOpen((open) => !open)}
                  onNavigate={closeAll}
                />
              ))}
            </ul>
            <Button href={contact.phoneHref} Icon={Phone}>
              Call {contact.phone}
            </Button>
            {socials.length > 0 && <SocialLinks className="menu-social" />}
          </div>

          <button
            type="button"
            className="menu-toggle"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="main-menu"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <FiX aria-hidden="true" /> : <FiMenu aria-hidden="true" />}
          </button>
        </nav>
      </header>

      {menuOpen && (
        <button
          type="button"
          className="menu-backdrop"
          aria-label="Close menu"
          onClick={closeAll}
        />
      )}

      {socials.length > 0 && <SocialLinks className="social-rail" />}
    </>
  );
}
