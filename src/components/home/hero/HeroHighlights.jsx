import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { highlights } from "@/content/home";
import "./HeroHighlights.css";

/** Four results in one white panel that overlaps the hero. */
export default function HeroHighlights() {
  return (
    <section className="highlights" aria-label="Results so far">
      <ul>
        {highlights.map(({ figure, text, href }) => (
          <li key={href}>
            <Link href={href} className="highlight">
              <strong>{figure}</strong>
              <span>{text}</span>
              <ArrowUpRight size={20} aria-hidden="true" />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
