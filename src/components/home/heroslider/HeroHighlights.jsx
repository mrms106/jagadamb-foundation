
import {
  BookOpen,
  UsersRound,
  Leaf,
  Heart,
} from "lucide-react";

import "./HeroHighlights.css";

const highlights = [
  {
    icon: BookOpen,
    title: "Education",
    subtitle: "for All",
  },
  {
    icon: UsersRound,
    title: "Community",
    subtitle: "Empowerment",
  },
  {
    icon: Leaf,
    title: "Sustainable",
    subtitle: "Development",
  },
  {
    icon: Heart,
    title: "Care &",
    subtitle: "Support",
  },
];

export default function HeroHighlights() {
  return (
    <section
      className="hero-highlights"
      aria-label="Jagadamb Foundation's core pillars"
    >
      <div className="hero-highlights-inner">
        {highlights.map(({ icon: Icon, title, subtitle }) => (
          <div className="hero-highlight-item" key={title}>
            <Icon
              className="hero-highlight-icon"
              size={38}
              strokeWidth={1.5}
              aria-hidden="true"
            />

            <div className="hero-highlight-text">
              <h2>{title}</h2>
              <p>{subtitle}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
