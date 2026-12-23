import Link from "next/link";
import { ArrowUpRight, BookOpen, HeartPulse, Leaf, UsersRound } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import "./HeroHighlights.css";

const highlights = [
  {
    Icon: BookOpen,
    title: "Education",
    text: "25+ schools transformed",
    href: "/projects#education",
  },
  {
    Icon: Leaf,
    title: "Environment",
    text: "50,000+ saplings planted",
    href: "/projects#environment",
  },
  {
    Icon: UsersRound,
    title: "Women empowerment",
    text: "100+ Self-Help Groups supported",
    href: "/projects#women-empowerment",
  },
  {
    Icon: HeartPulse,
    title: "Healthcare",
    text: "10,000+ people reached",
    href: "/projects#healthcare",
  },
];

export default function HeroHighlights() {
  return (
    <section className="hero-highlights" aria-label="Main areas of work">
      <Reveal as="ul" className="hero-highlights-panel">
        {highlights.map(({ Icon, title, text, href }) => (
          <li key={title}>
            <Link href={href} className="hero-highlight">
              <span className="hero-highlight-icon" aria-hidden="true">
                <Icon size={26} strokeWidth={1.8} />
              </span>
              <span className="hero-highlight-text">
                <strong>{title}</strong>
                <span>{text}</span>
              </span>
              <ArrowUpRight
                className="hero-highlight-arrow"
                size={18}
                aria-hidden="true"
              />
            </Link>
          </li>
        ))}
      </Reveal>
    </section>
  );
}
