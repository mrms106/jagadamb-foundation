"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { HandHeart, Phone } from "lucide-react";
import { contact } from "@/content/site";
import "./PhoneBar.css";

/** Pages with a form of their own do not need the bar. */
const HIDDEN_ON = ["/volunteer", "/contact", "/thank-you"];

/**
 * Two buttons at the lower edge of a phone, within reach of the thumb. They
 * come when the visitor scrolls back up, and leave again on the way down.
 */
export default function PhoneBar() {
  const ref = useRef(null);
  const pathname = usePathname().replace(/(.)\/$/, "$1");
  const hidden = HIDDEN_ON.includes(pathname);

  useEffect(() => {
    const bar = ref.current;
    if (!bar) return;
    let last = window.scrollY;

    const onScroll = () => {
      const now = window.scrollY;
      if (Math.abs(now - last) < 12) return;
      const left = document.documentElement.scrollHeight - window.innerHeight - now;
      const show = now < last && now > window.innerHeight * 0.7 && left > 500;
      last = now;
      bar.toggleAttribute("data-show", show);
      bar.inert = !show;
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [hidden]);

  if (hidden) return null;

  return (
    <nav ref={ref} className="phone-bar" aria-label="Quick links" inert>
      <a href={contact.phoneHref}>
        <Phone size={20} aria-hidden="true" />
        Call us
      </a>
      <Link href="/volunteer">
        <HandHeart size={20} aria-hidden="true" />
        Volunteer
      </Link>
    </nav>
  );
}
