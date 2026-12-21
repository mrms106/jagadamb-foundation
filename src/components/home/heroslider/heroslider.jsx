
"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Play,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

import "./Hero.css";

const SLIDE_DURATION = 6500;

const slides = [
  {
    eyebrow: "JAGADAMB FOUNDATION",
    title: "Creating",
    highlight: "Brighter Futures",
    ending: "for Every Child",
    description:
      "A people-driven initiative working for education, empowerment and holistic development of communities.",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSMJT_mEe7x2gcFnxIOej3kzkXrBs2Fh42WZ0fFq9GG5zxuQkjIoIdCaII&s=10",
    alt: "Children learning and building a brighter future",
    primaryText: "Support Our Work",
    primaryLink: "/donate",
    secondaryText: "Watch Our Story",
    secondaryLink: "/about",
  },
  {
    eyebrow: "EMPOWERING COMMUNITIES",
    title: "Building",
    highlight: "Stronger Communities",
    ending: "Together",
    description:
      "Creating opportunities, supporting families and encouraging meaningful community participation.",
    image:
      "https://www.sahyogcare4u.org/blog/wp-content/uploads/2025/04/child-education-02.jpg",
    alt: "Children and communities supported through educational initiatives",
    primaryText: "Explore Our Work",
    primaryLink: "/our-work",
    secondaryText: "Our Story",
    secondaryLink: "/about",
  },
  {
    eyebrow: "EDUCATION FOR ALL",
    title: "Every Child",
    highlight: "Deserves a Chance",
    ending: "to Learn",
    description:
      "Supporting access to learning and helping children build the confidence to shape their future.",
    image:
      "https://give.do/blog/wp-content/uploads/2021/11/Education-top-10-blog-banner.jpg",
    alt: "Education opportunities and learning for children",
    primaryText: "Our Initiatives",
    primaryLink: "/our-work/education",
    secondaryText: "Get Involved",
    secondaryLink: "/get-involved",
  },
  {
    eyebrow: "A BETTER TOMORROW",
    title: "Small Actions",
    highlight: "Create Big Change",
    ending: "for Everyone",
    description:
      "Join a shared effort towards inclusive development, dignity and a more sustainable future.",
    image:
      "https://khushii.org/images/education/education-top-image.jpg",
    alt: "Children participating in education and community development",
    primaryText: "Join Our Mission",
    primaryLink: "/get-involved/volunteer",
    secondaryText: "Learn More",
    secondaryLink: "/about",
  },
];

const textVariants = {
  hidden: {
    opacity: 0,
    y: 24,
    filter: "blur(6px)",
  },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      duration: 0.8,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

export default function HeroSlider() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [direction, setDirection] = useState(1);

  const nextSlide = useCallback(() => {
    setDirection(1);
    setActiveSlide((current) => (current + 1) % slides.length);
  }, []);

  const prevSlide = useCallback(() => {
    setDirection(-1);
    setActiveSlide(
      (current) => (current - 1 + slides.length) % slides.length
    );
  }, []);

  const goToSlide = (index) => {
    setDirection(index > activeSlide ? 1 : -1);
    setActiveSlide(index);
  };

  // Continuous autoplay, including when hovered
  useEffect(() => {
    const timer = setInterval(nextSlide, SLIDE_DURATION);

    return () => clearInterval(timer);
  }, [nextSlide]);

  const slide = slides[activeSlide];

  return (
    <section
      className="jag-hero"
      aria-label="Jagadamb Foundation featured initiatives"
    >
      <div className="jag-hero-visual">
        <AnimatePresence initial={false} mode="sync">
          <motion.div
            className="jag-hero-slide"
            key={activeSlide}
            initial={{
              opacity: 0,
              x: direction * 35,
            }}
            animate={{
              opacity: 1,
              x: 0,
            }}
            exit={{
              opacity: 0,
              x: direction * -25,
            }}
            transition={{
              opacity: {
                duration: 1,
                ease: "easeInOut",
              },
              x: {
                duration: 1.1,
                ease: [0.22, 1, 0.36, 1],
              },
            }}
          >
            {/* Cinematic background image */}
            <motion.div
              className="jag-hero-image"
              initial={{ scale: 1.12 }}
              animate={{ scale: 1.02 }}
              transition={{
                duration: SLIDE_DURATION / 1000,
                ease: "linear",
              }}
            >
              <Image
                src={slide.image}
                alt={slide.alt}
                fill
                priority={activeSlide === 0}
                sizes="100vw"
                className="jag-hero-photo"
              />
            </motion.div>

            {/* Subtle image contrast */}
            <div className="jag-hero-photo-shade" />

            {/* Continuously moving ivory watercolor wash */}
            <motion.div
              className="jag-hero-wash"
              initial={{
                opacity: 0,
                scale: 0.85,
                x: -25,
                filter: "blur(20px)",
              }}
              animate={{
                opacity: [0.78, 1, 0.86, 1],
                scale: [0.92, 1.06, 0.98, 1.03],
                x: [0, 12, -8, 0],
                filter: [
                  "blur(18px)",
                  "blur(9px)",
                  "blur(15px)",
                  "blur(10px)",
                ],
              }}
              transition={{
                opacity: {
                  duration: 9,
                  repeat: Infinity,
                  ease: "easeInOut",
                },
                scale: {
                  duration: 12,
                  repeat: Infinity,
                  ease: "easeInOut",
                },
                x: {
                  duration: 14,
                  repeat: Infinity,
                  ease: "easeInOut",
                },
                filter: {
                  duration: 12,
                  repeat: Infinity,
                  ease: "easeInOut",
                },
              }}
            />

            {/* Soft spreading orange pigment */}
            <motion.div
              className="jag-hero-orange-wash"
              initial={{
                opacity: 0,
                scale: 0.8,
                x: -15,
                y: 10,
              }}
              animate={{
                opacity: [0.35, 0.68, 0.42, 0.62],
                scale: [0.86, 1.08, 0.96, 1.04],
                x: [0, 18, -12, 0],
                y: [0, -10, 12, 0],
              }}
              transition={{
                opacity: {
                  duration: 11,
                  repeat: Infinity,
                  ease: "easeInOut",
                },
                scale: {
                  duration: 13,
                  repeat: Infinity,
                  ease: "easeInOut",
                },
                x: {
                  duration: 15,
                  repeat: Infinity,
                  ease: "easeInOut",
                },
                y: {
                  duration: 12,
                  repeat: Infinity,
                  ease: "easeInOut",
                },
              }}
            />

            {/* Hero text */}
            <div className="jag-hero-container">
              <motion.div
                className="jag-hero-content"
                initial="hidden"
                animate="visible"
                variants={{
                  hidden: {},
                  visible: {
                    transition: {
                      staggerChildren: 0.14,
                      delayChildren: 0.35,
                    },
                  },
                }}
              >
                <motion.span
                  className="jag-hero-eyebrow"
                  variants={textVariants}
                >
                  {slide.eyebrow}
                </motion.span>

                <motion.h1
                  className="jag-hero-title"
                  variants={textVariants}
                >
                  {slide.title}
                  <br />

                  <span className="jag-hero-highlight">
                    {slide.highlight}
                  </span>

                  <br />
                  {slide.ending}
                </motion.h1>

                <motion.p
                  className="jag-hero-description"
                  variants={textVariants}
                >
                  {slide.description}
                </motion.p>

                <motion.div
                  className="jag-hero-actions"
                  variants={textVariants}
                >
                  <Link
                    href={slide.primaryLink}
                    className="jag-hero-primary"
                  >
                    {slide.primaryText}
                    <ArrowRight size={17} />
                  </Link>

                  <Link
                    href={slide.secondaryLink}
                    className="jag-hero-secondary"
                  >
                    <span className="jag-hero-play">
                      <Play size={12} fill="currentColor" />
                    </span>

                    {slide.secondaryText}
                  </Link>
                </motion.div>
              </motion.div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Slide controls */}
        <div className="jag-hero-controls">
          <button
            type="button"
            className="jag-hero-arrow"
            onClick={prevSlide}
            aria-label="Previous slide"
          >
            <ChevronLeft size={19} />
          </button>

          <div className="jag-hero-pagination">
            {slides.map((item, index) => (
              <button
                key={item.image}
                type="button"
                className={`jag-hero-dot ${
                  activeSlide === index ? "active" : ""
                }`}
                onClick={() => goToSlide(index)}
                aria-label={`Go to slide ${index + 1}`}
                aria-current={
                  activeSlide === index ? "true" : undefined
                }
              />
            ))}
          </div>

          <button
            type="button"
            className="jag-hero-arrow"
            onClick={nextSlide}
            aria-label="Next slide"
          >
            <ChevronRight size={19} />
          </button>
        </div>

        {/* Slide progress timer */}
        <div className="jag-hero-progress">
          <motion.div
            key={activeSlide}
            className="jag-hero-progress-fill"
            initial={{ width: "0%" }}
            animate={{ width: "100%" }}
            transition={{
              duration: SLIDE_DURATION / 1000,
              ease: "linear",
            }}
          />
        </div>
      </div>
    </section>
  );
}
