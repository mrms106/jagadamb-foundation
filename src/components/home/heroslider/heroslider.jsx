
"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Play, ChevronLeft, ChevronRight } from "lucide-react";
import "./Hero.css";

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
    alt: "Children and education initiative",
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
    alt: "Child education and community support",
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
    alt: "Education and learning opportunities for children",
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
    alt: "Education initiative supporting children and communities",
    primaryText: "Join Our Mission",
    primaryLink: "/get-involved/volunteer",
    secondaryText: "Learn More",
    secondaryLink: "/about",
  },
];

const slideVariants = {
  initial: {
    opacity: 0,
  },
  animate: {
    opacity: 1,
    transition: {
      duration: 0.65,
      ease: "easeInOut",
    },
  },
  exit: {
    opacity: 0,
    transition: {
      duration: 0.35,
    },
  },
};

export default function HeroSlider() {
  const [activeSlide, setActiveSlide] = useState(0);

  const nextSlide = () => {
    setActiveSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setActiveSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % slides.length);
    }, 6000);

    return () => clearInterval(timer);
  }, []);

  const slide = slides[activeSlide];

  return (
    <section
      className="hero-slider"
      aria-label="Jagadamb Foundation featured initiatives"
    >
      {/* Background image */}

      <AnimatePresence mode="wait">
        <motion.div
          key={slide.image}
          className="hero-image-layer"
          variants={slideVariants}
          initial="initial"
          animate="animate"
          exit="exit"
        >
          <Image
            src={slide.image}
            alt={slide.alt}
            fill
            priority={activeSlide === 0}
            sizes="100vw"
            className="hero-background-image"
          />
        </motion.div>
      </AnimatePresence>

      <div className="hero-image-overlay" />

      {/* Hero content */}

      <div className="hero-container">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeSlide}
            className="hero-content"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.55, ease: "easeOut" }}
          >
            <span className="hero-eyebrow">{slide.eyebrow}</span>

            <h1 className="hero-title">
              {slide.title}
              <br />
              <span>{slide.highlight}</span>
              <br />
              {slide.ending}
            </h1>

            <p className="hero-description">
              {slide.description}
            </p>

            <div className="hero-actions">
              <Link
                href={slide.primaryLink}
                className="hero-primary-button"
              >
                {slide.primaryText}
                <ArrowRight size={17} />
              </Link>

              <Link
                href={slide.secondaryLink}
                className="hero-secondary-button"
              >
                <Play size={15} fill="currentColor" />
                {slide.secondaryText}
              </Link>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Slider navigation */}

      <div className="hero-slider-controls">
        <button
          type="button"
          className="hero-arrow"
          onClick={prevSlide}
          aria-label="Previous slide"
        >
          <ChevronLeft size={20} />
        </button>

        <div className="hero-pagination">
          {slides.map((item, index) => (
            <button
              key={item.image}
              type="button"
              className={`hero-dot ${
                activeSlide === index ? "active" : ""
              }`}
              onClick={() => setActiveSlide(index)}
              aria-label={`Go to slide ${index + 1}`}
              aria-current={activeSlide === index ? "true" : undefined}
            />
          ))}
        </div>

        <button
          type="button"
          className="hero-arrow"
          onClick={nextSlide}
          aria-label="Next slide"
        >
          <ChevronRight size={20} />
        </button>
      </div>

      {/* Screen reader slide status */}

      <p className="sr-only" aria-live="polite">
        Slide {activeSlide + 1} of {slides.length}: {slide.title}{" "}
        {slide.highlight} {slide.ending}
      </p>
    </section>
  );
}
