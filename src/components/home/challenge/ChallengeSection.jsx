
"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useInView } from "framer-motion";
import "./ChallengeSection.css";


const challenges = [
  {
    number: "01",
    title: "Farmer Distress & Water Scarcity",
    description:
      "Farmers across Maharashtra face growing uncertainty from irregular rainfall, drought, rising cultivation costs, and crop losses. Water scarcity and unstable agricultural incomes put pressure on farming families and rural communities.",
    image:
      "https://www.ruralvoice.in/uploads/images/2026/06/image_750x_6a3242a856c02.jpg",
    alt:
      "Maharashtra farmer examining dry soil in a drought-affected agricultural field",
    imageSide: "left",
  },
  {
    number: "02",
    title: "Unequal Access to Education",
    description:
      "Many children in rural and tribal communities face barriers to quality education, including limited learning resources, inadequate facilities, and fewer opportunities to develop essential skills. Every child deserves the chance to learn and build a better future.",
    image:
      "https://give.do/blog/wp-content/uploads/2021/11/Education-top-10-blog-banner.jpg",
    alt:
      "Children in India learning and developing through educational support",
    imageSide: "right",
  },
  {
    number: "03",
    title: "Healthcare & Women's Livelihoods",
    description:
      "Women in rural communities can face barriers to healthcare, financial independence, and skill development. Better access to health services, vocational training, and livelihood opportunities can help women build stronger families and more resilient communities.",
    image:
      "https://files.globalgiving.org/pfil/1833/pict_large.jpg?m=1188574682000",
    alt:
      "Rural women in Maharashtra participating in vocational and computer skills training",
    imageSide: "left",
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
          <span>Every child deserves an opportunity.</span>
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
            Millions of Children{" "}
            <span>Risk Being</span>
            <em>Left Behind</em>
          </h2>

          <p>
            Without urgent action today, an entire generation
            of India&apos;s most vulnerable children may grow up
            without the education, skills, or confidence to
            shape their own futures.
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
