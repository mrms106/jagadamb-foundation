
"use client";

import {
  BookOpen,
  UsersRound,
  Leaf,
  Heart,
} from "lucide-react";

import { motion } from "framer-motion";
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

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const itemVariants = {
  hidden: {
    opacity: 0,
    y: 25,
    scale: 0.96,
    filter: "blur(4px)",
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    filter: "blur(0px)",
    transition: {
      duration: 0.65,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

export default function HeroHighlights() {
  return (
    <section
      className="hero-highlights"
      aria-label="Jagadamb Foundation's core pillars"
    >
      <motion.div
        className="hero-highlights-inner"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{
          once: false,
          amount: 0.35,
        }}
      >
        {highlights.map(({ icon: Icon, title, subtitle }) => (
          <motion.div
            className="hero-highlight-item"
            key={title}
            variants={itemVariants}
          >
            <motion.div
              className="hero-highlight-icon-wrap"
              whileHover={{
                y: -4,
                rotate: -4,
                scale: 1.06,
              }}
              transition={{
                duration: 0.25,
                ease: "easeOut",
              }}
            >
              <Icon
                className="hero-highlight-icon"
                size={37}
                strokeWidth={1.6}
                aria-hidden="true"
              />
            </motion.div>

            <div className="hero-highlight-text">
              <h2>{title}</h2>
              <p>{subtitle}</p>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
