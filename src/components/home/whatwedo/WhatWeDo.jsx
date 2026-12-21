
"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import "./WhatWeDo.css";

const initiatives = [
  {
    number: "01",
    eyebrow: "LEARNING & OPPORTUNITY",
    title: "Strong Foundations",
    subtitle: "In Schools",
    description:
      "We work to improve learning experiences through educational support, creative activities, and access to opportunities that help children build a stronger future.",
    image:
      "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1600&q=85",
    alt: "School children learning together in a classroom",
    theme: "orange",
    link: "/our-work/education",
  },
  {
    number: "02",
    eyebrow: "COMMUNITY & WELLBEING",
    title: "Holistic Growth",
    subtitle: "Beyond Schools",
    description:
      "Education goes beyond the classroom. We aim to support children's wellbeing, confidence, creativity, and personal growth through community-focused initiatives.",
    image:
      "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=1600&q=85",
    alt: "Children participating in a community learning activity",
    theme: "yellow",
    link: "/our-work/community",
  },
  {
    number: "03",
    eyebrow: "EMPOWERMENT & PROGRESS",
    title: "Stronger Communities",
    subtitle: "For Tomorrow",
    description:
      "We believe meaningful change starts locally. Our initiatives focus on encouraging participation, building awareness, and creating opportunities for people and communities to thrive.",
    image:
      "https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?auto=format&fit=crop&w=1600&q=85",
    alt: "Community members working together toward positive change",
    theme: "red",
    link: "/our-work/social-development",
  },
];

function InitiativeCard({ item, index }) {
  const ref = useRef(null);
  const inView = useInView(ref, {
    once: false,
    amount: 0.15,
  });

  return (
    <motion.article
      ref={ref}
      className={`what-card what-card-${item.theme}`}
      style={{ "--card-index": index }}
      initial={{ opacity: 0, y: 90, scale: 0.97 }}
      animate={
        inView
          ? { opacity: 1, y: 0, scale: 1 }
          : { opacity: 0.7, y: 35, scale: 0.98 }
      }
      transition={{
        duration: 0.75,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      <div className="what-card-content">
        <span className="what-card-number">{item.number}</span>

        <span className="what-card-eyebrow">
          {item.eyebrow}
        </span>

        <div className="what-card-heading">
          <h3>{item.title}</h3>
          <p className="what-card-subtitle">{item.subtitle}</p>
        </div>

        <p className="what-card-description">
          {item.description}
        </p>

        <a className="what-card-link" href={item.link}>
          Explore Initiative
          <span className="what-card-link-icon">
            <ArrowUpRight size={19} />
          </span>
        </a>

        <span className="what-card-watermark">
          J
        </span>
      </div>

      <div className="what-card-image">
        <img
          src={item.image}
          alt={item.alt}
          loading="lazy"
          decoding="async"
        />

        <div className="what-card-image-overlay" />

        <span className="what-card-image-label">
          JAGADAMB FOUNDATION
        </span>
      </div>
    </motion.article>
  );
}

export default function WhatWeDo() {
  return (
    <section
      className="what-we-do"
      aria-labelledby="what-we-do-title"
    >
      <div className="what-section-heading">
        <motion.span
          className="what-section-tag"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.4 }}
          transition={{ duration: 0.6 }}
        >
          WHAT WE DO
        </motion.span>

        <motion.h2
          id="what-we-do-title"
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.75 }}
        >
          Creating Change,
          <span> One Community at a Time</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.7, delay: 0.15 }}
        >
          Through education, empowerment, and community
          development, we work toward a future where every
          individual has the opportunity to grow.
        </motion.p>
      </div>

      <div className="what-cards-stack">
        {initiatives.map((item, index) => (
          <InitiativeCard
            key={item.number}
            item={item}
            index={index}
          />
        ))}
      </div>
    </section>
  );
}
