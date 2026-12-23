"use client";

import { motion } from "framer-motion";
import "./StoriesOfHope.css";

const images = [
  {
    src: "https://images.pexels.com/photos/35558791/pexels-photo-35558791.jpeg?auto=compress&cs=tinysrgb&w=1600",
    alt: "Students writing on slates in a village school in Melghat, Maharashtra",
    className: "hope-image-large",
  },
  {
    src: "https://images.unsplash.com/photo-1709633644385-e4e51e5646f1?fm=jpg&q=80&w=1200&auto=format&fit=crop",
    alt: "A woman holding soil in her hands in Nagpur, Maharashtra",
    className: "hope-image-small",
  },
  {
    src: "https://images.pexels.com/photos/20515274/pexels-photo-20515274.jpeg?auto=compress&cs=tinysrgb&w=1200",
    alt: "A farmer with oxen in Nagpur, Maharashtra",
    className: "hope-image-small",
  },
  {
    src: "https://images.pexels.com/photos/20458051/pexels-photo-20458051.jpeg?auto=compress&cs=tinysrgb&w=1600",
    alt: "Farmers harvesting crops in a field in Nagpur, Maharashtra",
    className: "hope-image-wide",
  },
];

export default function StoriesOfHope() {
  return (
    <section className="stories-hope-section">
      <div className="stories-hope-container">

        {/* Quote Heading */}
        <motion.div
          className="stories-hope-heading"
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="stories-hope-eyebrow">
            STORIES OF HOPE
          </span>

          <h2 id="stories-hope-title">
            Every person deserves a chance to shine.
            <br />
            <span>Every act of Seva creates a brighter tomorrow.</span>
          </h2>
        </motion.div>

        {/* Image Gallery */}
        <div className="stories-hope-gallery">
          {images.map((image, index) => (
            <motion.div
              className={`stories-hope-image ${image.className}`}
              key={image.src}
              initial={{ opacity: 0, y: 45, scale: 0.96 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{
                duration: 0.75,
                delay: index * 0.12,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <img src={image.src} alt={image.alt} loading="lazy" />
              <div className="stories-hope-image-overlay" />
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}