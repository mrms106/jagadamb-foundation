"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";

import childrenPhoto from "@/assets/photos/children.jpg";
import schoolPhoto from "@/assets/photos/school-mural.jpg";
import plantationPhoto from "@/assets/photos/plantation.jpg";
import ambulancePhoto from "@/assets/photos/ambulance.jpg";

import "./Hero.css";

const SLIDE_DURATION = 6500;

const slides = [
  {
    eyebrow: "Jagdamb Social Foundation",
    title: "Seva that",
    highlight: "strengthens communities",
    ending: "every day",
    description:
      "Inspired by the vision of Hon. MP Dr. Amol Kolhe, we work towards an educated, healthy, self-reliant and environmentally conscious society.",
    image: childrenPhoto,
    alt: "Smiling school children",
    primary: ["See our projects", "/projects"],
    secondary: ["Our story", "/about"],
  },
  {
    eyebrow: "Education",
    title: "Transforming schools,",
    highlight: "shaping futures",
    ending: "for children",
    description:
      "25+ schools transformed with improved infrastructure, sanitation facilities and more engaging learning spaces.",
    image: schoolPhoto,
    alt: "Painted entrance of a Zilla Parishad primary school at Nimgaon Khandoba",
    primary: ["Our education work", "/projects#education"],
    secondary: ["Partner through CSR", "/csr"],
  },
  {
    eyebrow: "Environment",
    title: "Restoring nature,",
    highlight: "sustaining life",
    ending: "together",
    description:
      "50,000+ saplings planted and 5+ water bodies rejuvenated through environmental conservation work.",
    image: plantationPhoto,
    alt: "Rows of young saplings on open land with trees behind",
    primary: ["Our environment work", "/projects#environment"],
    secondary: ["Join as a volunteer", "/volunteer"],
  },
  {
    eyebrow: "Healthcare",
    title: "Bringing care",
    highlight: "closer to people",
    ending: "who need it",
    description:
      "10,000+ people reached through cancer screening, ambulance support and healthcare equipment donations.",
    image: ambulancePhoto,
    alt: "Ambulance with its stretcher out, decorated with garlands",
    primary: ["Our healthcare work", "/projects#healthcare"],
    secondary: ["Contact us", "/contact"],
  },
];

const motionQuery = "(prefers-reduced-motion: reduce)";

function subscribeToMotion(callback) {
  const query = window.matchMedia(motionQuery);
  query.addEventListener("change", callback);
  return () => query.removeEventListener("change", callback);
}

export default function HeroSlider() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  // The other photos wait until the first one has had time to load.
  const [loadRest, setLoadRest] = useState(false);

  const reducedMotion = useSyncExternalStore(
    subscribeToMotion,
    () => window.matchMedia(motionQuery).matches,
    () => false
  );
  const playing = !paused && !reducedMotion;

  const move = (step) =>
    setActive((current) => (current + step + slides.length) % slides.length);

  useEffect(() => {
    const timer = setTimeout(() => setLoadRest(true), 1500);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!playing) return;
    const timer = setTimeout(
      () => setActive((current) => (current + 1) % slides.length),
      SLIDE_DURATION
    );
    return () => clearTimeout(timer);
  }, [active, playing]);

  return (
    <section
      className={`jag-hero ${playing ? "is-playing" : ""}`}
      aria-roledescription="carousel"
      aria-label="Our work"
    >
      <div className="jag-hero-media">
        {slides.map((slide, index) => (
          <div
            key={slide.eyebrow}
            className={`jag-hero-photo ${index === active ? "is-active" : ""}`}
            aria-hidden={index !== active}
          >
            {(index === 0 || loadRest || index === active) && (
              <Image
                src={slide.image}
                alt={slide.alt}
                fill
                preload={index === 0}
                sizes="100vw"
              />
            )}
          </div>
        ))}
      </div>

      <div className="jag-hero-inner">
        <div className="jag-hero-stack" aria-live={playing ? "off" : "polite"}>
          {slides.map((slide, index) => {
            const Heading = index === 0 ? "h1" : "h2";
            const isActive = index === active;

            return (
              <div
                key={slide.eyebrow}
                className={`jag-hero-content ${isActive ? "is-active" : ""}`}
                role="group"
                aria-roledescription="slide"
                aria-label={`${index + 1} of ${slides.length}`}
                inert={!isActive}
              >
                <p className="jag-hero-eyebrow">{slide.eyebrow}</p>
                <Heading className="jag-hero-title">
                  {slide.title} <span>{slide.highlight}</span> {slide.ending}
                </Heading>
                <p className="jag-hero-description">{slide.description}</p>
                <div className="jag-hero-actions">
                  <Link href={slide.primary[1]} className="jag-hero-primary">
                    {slide.primary[0]}
                    <ArrowRight size={18} aria-hidden="true" />
                  </Link>
                  <Link href={slide.secondary[1]} className="jag-hero-secondary">
                    {slide.secondary[0]}
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        <div className="jag-hero-controls">
          <button type="button" onClick={() => move(-1)} aria-label="Previous slide">
            <ChevronLeft size={20} />
          </button>
          <button type="button" onClick={() => move(1)} aria-label="Next slide">
            <ChevronRight size={20} />
          </button>

          <div className="jag-hero-dots">
            {slides.map((slide, index) => (
              <button
                key={slide.eyebrow}
                type="button"
                className={index === active ? "is-active" : ""}
                onClick={() => setActive(index)}
                aria-label={`Show slide ${index + 1}: ${slide.eyebrow}`}
                aria-current={index === active ? "true" : undefined}
              >
                <span />
              </button>
            ))}
          </div>

          <button
            type="button"
            className="jag-hero-pause"
            onClick={() => setPaused((value) => !value)}
            aria-label={paused ? "Play slides" : "Pause slides"}
          >
            {paused ? <Play size={16} /> : <Pause size={16} />}
          </button>
        </div>
      </div>
    </section>
  );
}
