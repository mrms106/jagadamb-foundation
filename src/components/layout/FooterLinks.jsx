import Link from "next/link";
import InView from "@/components/motion/InView";

/** One group of links. wide puts them in two columns. */
export default function FooterLinks({ title, links, wide = false }) {
  return (
    <InView
      as="nav"
      effect="footer"
      aria-label={title}
      className={wide ? "footer-wide" : ""}
    >
      <h2 className="footer-heading">{title}</h2>
      <ul className="footer-list">
        {links.map(({ label, href }) => (
          <li key={href}>
            <Link href={href} className="footer-link">
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </InView>
  );
}
