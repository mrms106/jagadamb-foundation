import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import CountUp from "@/components/motion/CountUp";
import ScrollScene from "@/components/motion/ScrollScene";
import { highlights } from "@/content/home";
import "./HeroHighlights.css";

/**
 * Four results: one white panel on large screens, a plain list with thin lines
 * on phones.
 */
export default function HeroHighlights() {
  return (
    <section className="highlights" aria-label="Results so far">
      <ScrollScene as="ul" from="start 86%" to="end 72%">
        {highlights.map(({ value, text, href }) => (
          <li key={href} data-step>
            <Link href={href} className="highlight">
              <strong>
                <CountUp value={value} />+
              </strong>
              <span>{text}</span>
              <ArrowUpRight size={20} aria-hidden="true" />
            </Link>
          </li>
        ))}
      </ScrollScene>
    </section>
  );
}
