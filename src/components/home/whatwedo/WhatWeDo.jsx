"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import "./WhatWeDo.css";
import educationImage from './images/education.jpg'
import helthCareImage from './images/healthcare.jpg'
import skillsImage from './images/skills.jpg'

const initiatives = [
  {
    number: "01",
    eyebrow: "EDUCATION",
    title: "School Transformation",
    subtitle: "& Sanitation",
    description:
      "We improve school infrastructure, classrooms and toilet facilities to create safe, welcoming learning environments for children.",
    image: educationImage,
    alt: "Newly built yellow school toilet block with washing taps",
    theme: "orange",
    link: "/our-work/education",
    linkText: "Explore our education work",
  },
  // {
  //   number: "02",
  //   eyebrow: "ENVIRONMENT",
  //   title: "Tree Plantation",
  //   subtitle: "& Water Conservation",
  //   description:
  //     "Through plantation drives and lake rejuvenation, we work to restore green cover, protect water resources and support local biodiversity.",
  //   image: "https://res.cloudinary.com/dabeszxyj/image/upload/v1798008762/04_gbio8w.jpg",
  //   alt: "Young saplings at a tree plantation site",
  //   theme: "yellow",
  //   link: "/our-work/environment",
  //   linkText: "Explore our environment work",
  // },
  {
    number: "02",
    eyebrow: "HEALTHCARE",
    title: "Community Healthcare",
    subtitle: "& Medical Support",
    description:
      "Our healthcare initiatives include cancer screening, ambulance support and donations of medical equipment to bring care closer to people.",
    image: helthCareImage,
    alt: "Ambulance with a stretcher for patient transport",
    theme: "red",
    link: "/our-work/healthcare",
    linkText: "Explore our healthcare work",
  },
  {
    number: "03",
    eyebrow: "LIVELIHOODS",
    title: "Women Empowerment",
    subtitle: "& Skill Development",
    description:
      "We help form and strengthen women's Self-Help Groups and support vocational training, employability and entrepreneurship.",
    image: skillsImage,
    alt: "Participants attending a skill development session",
    theme: "yellow",
    link: "/our-work/women-empowerment",
    linkText: "Explore our livelihood work",
  },
];

function InitiativeCard({ item, index }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: false, amount: 0.15 });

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
      transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="what-card-content">
        <span className="what-card-number">{item.number}</span>
        <span className="what-card-eyebrow">{item.eyebrow}</span>

        <div className="what-card-heading">
          <h3>
            {item.title}{" "}
            <span className="what-card-subtitle">{item.subtitle}</span>
          </h3>
        </div>

        <p className="what-card-description">{item.description}</p>

        <Link className="what-card-link" href={item.link}>
          {item.linkText}
          <span className="what-card-link-icon" aria-hidden="true">
            <ArrowUpRight size={19} />
          </span>
        </Link>

        <span className="what-card-watermark" aria-hidden="true">
          J
        </span>
      </div>

      <div className="what-card-image">
        <Image
          src={item.image}
          alt={item.alt}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          style={{ objectFit: "cover" }}
        />

        <div className="what-card-image-overlay" />

        <span className="what-card-image-label">
          JAGDAMB SOCIAL FOUNDATION
        </span>
      </div>
    </motion.article>
  );
}

export default function WhatWeDo() {
  return (
    <section className="what-we-do" aria-labelledby="what-we-do-title">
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
          Our Social Work,
          <span> From Schools to Communities</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.7, delay: 0.15 }}
        >
          Jagdamb Social Foundation works in education, environment,
          healthcare, women empowerment, skill development and
          humanitarian relief.
        </motion.p>
      </div>

      <div className="what-cards-stack">
        {initiatives.map((item, index) => (
          <InitiativeCard key={item.number} item={item} index={index} />
        ))}
      </div>
    </section>
  );
}