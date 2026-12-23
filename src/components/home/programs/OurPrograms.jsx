
"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Plus, Minus } from "lucide-react";
import "./OurPrograms.css";
const programs = [
  {
    number: "01",
    title: "Education & School Transformation",
    subtitle: "Transforming schools, shaping futures",
    description:
      "School transformation, infrastructure development, sanitation facilities and better learning environments for children.",
    image: "https://res.cloudinary.com/dabeszxyj/image/upload/v1798008206/01_pxuias.jpg",
    alt: "Newly built yellow school toilet block with washing taps",
    href: "/our-work/education",
    color: "#ef0e0e",
  },
  {
    number: "02",
    title: "Environment Conservation",
    subtitle: "Restoring nature, sustaining life",
    description:
      "Tree plantation drives, lake rejuvenation and water conservation to restore green cover and protect natural resources.",
    image: "https://images.pexels.com/photos/8543577/pexels-photo-8543577.jpeg?_gl=1*3o3ge6*_ga*MTAzNzIwNzY4My4xNzk4MDExMDQ4*_ga_8JE65Q40S6*czE3OTgwMTEwNDckbzEkZzEkdDE3OTgwMTEwNTUkajUyJGwwJGgw",
    alt: "Young saplings at a tree plantation site",
    href: "/our-work/environment",
    color: "#ff9f1c",
  },
  {
    number: "03",
    title: "Healthcare",
    subtitle: "Healthcare for all",
    description:
      "Cancer screening, ambulance support and healthcare equipment donations that bring medical help closer to communities.",
    image: "https://res.cloudinary.com/dabeszxyj/image/upload/v1798010796/helthcar01_tgyhqh.jpg",
    alt: "Ambulance with a stretcher for patient transport",
    href: "/our-work/healthcare",
    color: "#f5b51b",
  },
  {
    number: "04",
    title: "Women Empowerment & Skills",
    subtitle: "Building confidence and financial independence",
    description:
      "Forming and strengthening Self-Help Groups, with vocational training, livelihood opportunities and entrepreneurship development.",
    image: "https://images.pexels.com/photos/3869086/pexels-photo-3869086.jpeg?_gl=1*129rrha*_ga*MTAzNzIwNzY4My4xNzk4MDExMDQ4*_ga_8JE65Q40S6*czE3OTgwMTEwNDckbzEkZzEkdDE3OTgwMTExMTQkajU0JGwwJGgw",
    alt: "Young men and women at a practical technical training session",
    href: "/our-work/women-empowerment",
    color: "#ef0e0e",
  },
  {
    number: "05",
    title: "Humanitarian Relief",
    subtitle: "Standing together in times of need",
    description:
      "COVID-19 relief, emergency assistance and community welfare initiatives for people who need support.",
    image: "https://res.cloudinary.com/dabeszxyj/image/upload/v1798010541/5-relief_gbinxr.jpg",
    alt: "Group gathered at a free hearing aid distribution programme",
    href: "/our-work/humanitarian-relief",
    color: "#ff9f1c",
  },
];

const easing = [0.22, 1, 0.36, 1];

const reveal = {
  hidden: {
    opacity: 0,
    y: 45,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: easing,
    },
  },
};

const staggerContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const rowReveal = {
  hidden: {
    opacity: 0,
    y: 25,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease: easing,
    },
  },
};

const imageReveal = {
  initial: {
    opacity: 0,
    scale: 1.08,
    filter: "blur(5px)",
  },
  animate: {
    opacity: 1,
    scale: 1,
    filter: "blur(0px)",
    transition: {
      duration: 0.9,
      ease: easing,
    },
  },
  exit: {
    opacity: 0,
    scale: 0.97,
    filter: "blur(3px)",
    transition: {
      duration: 0.35,
      ease: easing,
    },
  },
};

export default function OurPrograms() {
  const [active, setActive] = useState(0);

  const currentProgram = programs[active];

  return (
    <section
      className="program-explorer"
      aria-labelledby="program-heading"
    >
      <div className="program-explorer-container">

        {/* SECTION INTRO */}

        <motion.div
          className="program-explorer-header"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{
            once: false,
            amount: 0.25,
            margin: "0px 0px -50px 0px",
          }}
        >
          <motion.div
            className="program-explorer-eyebrow"
            variants={rowReveal}
          >
            <span />
            OUR PROGRAMS
          </motion.div>

          <motion.h2
            id="program-heading"
            variants={reveal}
          >
            Where purpose
            <br />
            <span>becomes progress.</span>
          </motion.h2>

          <motion.p variants={rowReveal}>
            We focus on meaningful initiatives that create
            opportunities, strengthen communities, and help
            build a better future.
          </motion.p>
        </motion.div>

        {/* MAIN PROGRAM EXPLORER */}

        <motion.div
          className="program-explorer-layout"
          initial="hidden"
          whileInView="visible"
          viewport={{
            once: false,
            amount: 0.15,
            margin: "0px 0px -40px 0px",
          }}
          variants={{
            hidden: {},
            visible: {
              transition: {
                staggerChildren: 0.18,
              },
            },
          }}
        >

          {/* LEFT PROGRAM LIST */}

          <motion.div
            className="program-explorer-list"
            variants={reveal}
          >
            {programs.map((program, index) => {
              const isActive = active === index;

              return (
                <motion.div
                  className={`program-explorer-item ${
                    isActive ? "is-active" : ""
                  }`}
                  key={program.number}
                  variants={rowReveal}
                  style={{
                    "--program-item-color": program.color,
                  }}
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

                    <motion.span
                      className="program-explorer-toggle"
                      animate={{
                        rotate: isActive ? 180 : 0,
                        backgroundColor: isActive
                          ? program.color
                          : "transparent",
                      }}
                      transition={{
                        duration: 0.35,
                        ease: easing,
                      }}
                    >
                      {isActive ? (
                        <Minus size={18} />
                      ) : (
                        <Plus size={18} />
                      )}
                    </motion.span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isActive && (
                      <motion.div
                        className="program-explorer-details"
                        id={`program-content-${index}`}
                        key={`details-${index}`}
                        initial={{
                          height: 0,
                          opacity: 0,
                          y: -12,
                        }}
                        animate={{
                          height: "auto",
                          opacity: 1,
                          y: 0,
                        }}
                        exit={{
                          height: 0,
                          opacity: 0,
                          y: -8,
                        }}
                        transition={{
                          height: {
                            duration: 0.45,
                            ease: easing,
                          },
                          opacity: {
                            duration: 0.35,
                          },
                          y: {
                            duration: 0.4,
                            ease: easing,
                          },
                        }}
                      >
                        <div className="program-explorer-details-inner">
                          <motion.span
                            className="program-explorer-subtitle"
                            initial={{
                              opacity: 0,
                              x: -15,
                            }}
                            animate={{
                              opacity: 1,
                              x: 0,
                            }}
                            transition={{
                              delay: 0.1,
                              duration: 0.4,
                            }}
                          >
                            {program.subtitle}
                          </motion.span>

                          <motion.p
                            initial={{
                              opacity: 0,
                              y: 12,
                            }}
                            animate={{
                              opacity: 1,
                              y: 0,
                            }}
                            transition={{
                              delay: 0.15,
                              duration: 0.45,
                            }}
                          >
                            {program.description}
                          </motion.p>

                          <motion.a
                            href={program.href}
                            className="program-explorer-link"
                            initial={{
                              opacity: 0,
                              y: 10,
                            }}
                            animate={{
                              opacity: 1,
                              y: 0,
                            }}
                            transition={{
                              delay: 0.22,
                              duration: 0.4,
                            }}
                          >
                            Explore program
                            <ArrowUpRight size={17} />
                          </motion.a>
                        </div>

                        {/* MOBILE IMAGE */}

                        <motion.div
                          className="program-explorer-mobile-image"
                          initial={{
                            opacity: 0,
                            scale: 0.96,
                          }}
                          animate={{
                            opacity: 1,
                            scale: 1,
                          }}
                          transition={{
                            duration: 0.55,
                            delay: 0.1,
                            ease: easing,
                          }}
                        >
                          <img
                            src={program.image}
                            alt={program.alt}
                            loading="lazy"
                          />
                        </motion.div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}

            {/* FOOTNOTE */}

            <motion.div
              className="program-explorer-footnote"
              variants={rowReveal}
            >
              <span className="program-explorer-footnote-line" />
              <span>OUR COMMITMENT TO LASTING CHANGE</span>
            </motion.div>
          </motion.div>

          {/* RIGHT IMAGE */}

          <motion.div
            className="program-explorer-visual"
            variants={reveal}
          >
            <AnimatePresence mode="wait">
              <motion.div
                className="program-explorer-image"
                key={currentProgram.number}
                variants={imageReveal}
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

                <motion.div
                  className="program-explorer-image-caption"
                  initial={{
                    opacity: 0,
                    y: 18,
                  }}
                  animate={{
                    opacity: 1,
                    y: 0,
                  }}
                  transition={{
                    duration: 0.6,
                    delay: 0.25,
                  }}
                >
                  <span>{currentProgram.number} / 03</span>
                  <span>JAGADAMB FOUNDATION</span>
                </motion.div>
              </motion.div>
            </AnimatePresence>

            <motion.div
              className="program-explorer-image-accent"
              animate={{
                backgroundColor: currentProgram.color,
              }}
              transition={{
                duration: 0.6,
                ease: easing,
              }}
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
