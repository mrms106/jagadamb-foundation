
"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Plus, Minus } from "lucide-react";
import "./OurPrograms.css";

const programs = [
  {
    number: "01",
    title: "Education & Learning",
    subtitle: "Creating opportunities through education",
    description:
      "Supporting learning opportunities, educational resources, and initiatives that help children develop knowledge, confidence, and the skills to shape their future.",
    image:
      "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=1400&q=85",
    alt: "Children participating in a learning activity",
    href: "/our-work/education",
  },
  {
    number: "02",
    title: "Community Empowerment",
    subtitle: "Building stronger communities together",
    description:
      "Encouraging community participation, awareness, and development initiatives that create meaningful opportunities for individuals and families.",
    image:
      "https://images.unsplash.com/photo-1559027615-cd4628902d4a?auto=format&fit=crop&w=1400&q=85",
    alt: "Community members working together on a social initiative",
    href: "/our-work/community",
  },
  {
    number: "03",
    title: "Social Development",
    subtitle: "Care, inclusion, and meaningful change",
    description:
      "Working toward a more inclusive society through care, support, awareness, and initiatives that contribute to the well-being of communities.",
    image:
      "https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?auto=format&fit=crop&w=1400&q=85",
    alt: "People coming together to support social development",
    href: "/our-work/social-development",
  },
];

const fadeImage = {
  initial: { opacity: 0, scale: 1.035 },
  animate: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
  },
  exit: {
    opacity: 0,
    scale: 0.99,
    transition: { duration: 0.25 },
  },
};

export default function OurPrograms() {
  const [active, setActive] = useState(0);

  const currentProgram = programs[active];

  return (
    <section className="program-explorer" aria-labelledby="program-heading">
      <div className="program-explorer-container">

        {/* Intro */}
        <motion.div
          className="program-explorer-header"
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.75 }}
        >
          <div className="program-explorer-eyebrow">
            <span />
            OUR PROGRAMS
          </div>

          <h2 id="program-heading">
            Where purpose
            <br />
            <span>becomes progress.</span>
          </h2>

          <p>
            We focus on meaningful initiatives that create opportunities,
            strengthen communities, and help build a better future.
          </p>
        </motion.div>

        {/* Explorer */}
        <motion.div
          className="program-explorer-layout"
          initial={{ opacity: 0, y: 45 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, delay: 0.1 }}
        >

          {/* Left: Program list */}
          <div className="program-explorer-list">
            {programs.map((program, index) => {
              const isActive = active === index;

              return (
                <div
                  className={`program-explorer-item ${
                    isActive ? "is-active" : ""
                  }`}
                  key={program.number}
                >
                  <button
                    type="button"
                    className="program-explorer-trigger"
                    onMouseEnter={() => setActive(index)}
                    onFocus={() => setActive(index)}
                    onClick={() => setActive(index)}
                    aria-expanded={isActive}
                    aria-controls={`program-content-${index}`}
                  >
                    <span className="program-explorer-number">
                      {program.number}
                    </span>

                    <span className="program-explorer-title">
                      {program.title}
                    </span>

                    <span className="program-explorer-toggle">
                      {isActive ? (
                        <Minus size={18} />
                      ) : (
                        <Plus size={18} />
                      )}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isActive && (
                      <motion.div
                        className="program-explorer-details"
                        id={`program-content-${index}`}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{
                          height: { duration: 0.35 },
                          opacity: { duration: 0.25 },
                        }}
                      >
                        <div className="program-explorer-details-inner">
                          <span className="program-explorer-subtitle">
                            {program.subtitle}
                          </span>

                          <p>{program.description}</p>

                          <a href={program.href} className="program-explorer-link">
                            Explore program
                            <ArrowUpRight size={17} />
                          </a>
                        </div>

                        {/* Image also appears inline on mobile */}
                        <div className="program-explorer-mobile-image">
                          <img
                            src={program.image}
                            alt={program.alt}
                            loading="lazy"
                          />
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}

            <div className="program-explorer-footnote">
              <span className="program-explorer-footnote-line" />
              <span>OUR COMMITMENT TO LASTING CHANGE</span>
            </div>
          </div>

          {/* Right: Changing image */}
          <div className="program-explorer-visual">
            <AnimatePresence mode="wait">
              <motion.div
                className="program-explorer-image"
                key={currentProgram.number}
                variants={fadeImage}
                initial="initial"
                animate="animate"
                exit="exit"
              >
                <img
                  src={currentProgram.image}
                  alt={currentProgram.alt}
                  loading="lazy"
                />

                <div className="program-explorer-image-shade" />

                <div className="program-explorer-image-caption">
                  <span>{currentProgram.number} / 03</span>
                  <span>JAGADAMB FOUNDATION</span>
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="program-explorer-image-accent" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
