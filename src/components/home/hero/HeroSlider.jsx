"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import { ArrowRight, ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";

import Button from "@/components/ui/Button";
import Heading from "@/components/motion/Heading";
import { slides } from "@/content/home";

import "./Hero.css";

const SLIDE_DURATION = 6500;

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
            key={slide.label}
            className={`jag-hero-photo ${index === active ? "is-active" : ""}`}
            aria-hidden={index !== active}
          >
            {(index === 0 || loadRest || index === active) && (
              <Image
                src={slide.photo.image}
                alt={slide.photo.alt}
                fill
                preload={index === 0}
                sizes="(max-width: 820px) 100vw, 70vw"
                style={{ objectPosition: slide.focus }}
              />
            )}
          </div>
        ))}
      </div>

      <div className="jag-hero-inner">
        <div className="jag-hero-stack" aria-live={playing ? "off" : "polite"}>
          {slides.map((slide, index) => {
            const isActive = index === active;

            return (
              <div
                key={slide.label}
                className={`jag-hero-content ${isActive ? "is-active" : ""}`}
                role="group"
                aria-roledescription="slide"
                aria-label={`${index + 1} of ${slides.length}`}
                inert={!isActive}
              >
                <p className="jag-hero-label" lang={slide.lang}>
                  {slide.label}
                </p>
                <Heading
                  as={index === 0 ? "h1" : "h2"}
                  text={slide.title}
                  onLoad
                  className="title jag-hero-title"
                />
                <p className="jag-hero-description">{slide.text}</p>
                <div className="button-row">
                  <Button href={slide.primary[1]} Icon={ArrowRight}>
                    {slide.primary[0]}
                  </Button>
                  <Button href={slide.secondary[1]} variant="plain">
                    {slide.secondary[0]}
                  </Button>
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
                key={slide.label}
                type="button"
                className={index === active ? "is-active" : ""}
                onClick={() => setActive(index)}
                aria-label={`Show slide ${index + 1}: ${slide.label}`}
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
