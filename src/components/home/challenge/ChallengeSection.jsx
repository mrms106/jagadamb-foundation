
"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useInView } from "framer-motion";
import "./ChallengeSection.css";


const challenges = [
  {
    number: "01",
    title: "Schools That Need Better Spaces",
    description:
      "Worn buildings and inadequate sanitation can make learning harder. We work on school transformation, infrastructure and toilet facilities to create safer, more welcoming places to learn.",
    image: "https://res.cloudinary.com/dabeszxyj/image/upload/v1798008994/c1_hlzyaz.jpg",
    alt: "New English School building at Nimgaon",
    imageSide: "left",
    tagline: "Every child deserves a better place to learn.",
  },
  {
    number: "02",
    title: "Water & Green Cover Under Pressure",
    description:
      "Healthy communities depend on water and nature. Through lake rejuvenation, plantation drives and conservation, we work to restore green cover and protect water resources.",
    image: "https://res.cloudinary.com/dabeszxyj/image/upload/v1798009001/water_nzov1g.jpg",
    alt: "Excavation work at a water body with a shallow pool of water",
    imageSide: "right",
    tagline: "Restoring nature, sustaining life.",
  },
  {
    number: "03",
    title: "Health, Skills & Livelihoods",
    description:
      "Limited access to healthcare and training can hold families back. We support cancer screening and ambulance services, strengthen women's Self-Help Groups and offer vocational skill development.",
    image: "https://res.cloudinary.com/dabeszxyj/image/upload/v1798008998/skills_bcxrwj.jpg",
    alt: "Young men and women at a practical technical training session",
    imageSide: "left",
    tagline: "Building stronger, self-reliant communities.",
  },
];

function ChallengeCard({ challenge, index }) {
  const ref = useRef(null);
  const isInView = useInView(ref, {
    once: false,
    amount: 0.2,
  });

  const imageVariants = {
    hidden: {
      opacity: 0,
      scale: 0.94,
      x: challenge.imageSide === "left" ? -45 : 45,
    },
    visible: {
      opacity: 1,
      scale: 1,
      x: 0,
      transition: {
        duration: 0.85,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  const contentVariants = {
    hidden: {
      opacity: 0,
      y: 35,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.7,
        delay: 0.15,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  return (
    <motion.article
      ref={ref}
      className={`challenge-card ${
        challenge.imageSide === "right" ? "challenge-card-reverse" : ""
      }`}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
    >
      <motion.div
        className="challenge-image-wrap"
        variants={imageVariants}
      >
        <Image
          src={challenge.image}
          alt={challenge.alt}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="challenge-image"
        />

        <div className="challenge-image-overlay" />

        <span className="challenge-image-number">
          {challenge.number}
        </span>
      </motion.div>

      <motion.div
        className="challenge-content"
        variants={contentVariants}
      >
        <span className="challenge-number">
          THE CHALLENGE / {challenge.number}
        </span>

        <h3>{challenge.title}</h3>

        <p>{challenge.description}</p>

        <div className="challenge-bottom-line">
          <span />
          <span>{challenge.tagline}</span>
        </div>
      </motion.div>
    </motion.article>
  );
}

export default function ChallengeSection() {
  const headingRef = useRef(null);

  const headingInView = useInView(headingRef, {
    once: false,
    amount: 0.4,
  });

  return (
    <section
      className="challenge-section"
      aria-labelledby="challenge-heading"
    >
      <div className="challenge-container">
        <motion.div
          ref={headingRef}
          className="challenge-header"
          initial={{ opacity: 0, y: 30 }}
          animate={
            headingInView
              ? { opacity: 1, y: 0 }
              : { opacity: 0, y: 30 }
          }
          transition={{
            duration: 0.75,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          <span className="challenge-eyebrow">
            THE CHALLENGE
          </span>

          <h2 id="challenge-heading">
  Communities Need{" "}
  <span>More Than</span>
  <em>One-Time Help</em>
</h2>

<p>
  Lasting change comes from consistent effort in education,
  health, livelihoods and the environment, so that people
  are empowered and communities grow stronger.
</p>
        </motion.div>

        <div className="challenge-list">
          {challenges.map((challenge, index) => (
            <ChallengeCard
              key={challenge.number}
              challenge={challenge}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
