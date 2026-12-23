"use client";

import { motion } from "framer-motion";
import "./StoriesOfHope.css";

const images = [
  {
    src: "https://miro.medium.com/v2/resize%3Afit%3A1358/format%3Awebp/1%2AZJMybLMdP5djPWrvFhC_6Q.png",
    alt: "Volunteer helping children with their studies",
    className: "hope-image-large",
  },
  {
    src: "https://cms.dmpcdn.com/news/2022/04/13/1b7b9860-bb08-11ec-b3f1-d3b6ec7bc955_original.jpg",
    alt: "Children learning together in a community classroom",
    className: "hope-image-small",
  },
  {
    src: "https://miro.medium.com/v2/resize%3Afit%3A1400/0%2ALhqlSqYC4debF-Ki.jpg",
    alt: "Community educator teaching children",
    className: "hope-image-small",
  },
  {
    src: "https://www.uri.org/sites/default/files/styles/hero_banner/public/media/images/2020/CSK%204.jpg?h=7d0332b7",
    alt: "Children participating in an outdoor learning activity",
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

          <h2>
            Every child deserves a chance to shine.
            <br />
            <span>Every small step creates a brighter tomorrow.</span>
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