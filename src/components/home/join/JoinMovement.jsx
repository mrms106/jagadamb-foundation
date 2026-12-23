"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import "./JoinMovement.css";

export default function JoinMovement() {
  const sectionReveal = {
    hidden: { opacity: 0, y: 35 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.22, 1, 0.36, 1],
        staggerChildren: 0.18,
      },
    },
  };

  const childReveal = {
    hidden: { opacity: 0, y: 25 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.65,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  return (
    <section className="join-section">
      <div className="join-container">

        <motion.div
          className="join-topline"
          variants={sectionReveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.2 }}
        >
          <motion.span variants={childReveal} className="join-label">
            BE PART OF THE CHANGE
          </motion.span>

          <motion.span variants={childReveal} className="join-line" />

          <motion.span variants={childReveal} className="join-index">
            JAGADAMB FOUNDATION
          </motion.span>
        </motion.div>

        <motion.div
          className="join-content"
          variants={sectionReveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.25 }}
        >
          <motion.div variants={childReveal} className="join-heading">
            <h2>
              A better tomorrow
              <br />
              doesn't happen
              <br />
              <span>by itself.</span>
            </h2>
          </motion.div>

          <motion.div variants={childReveal} className="join-right">
            <p>
              It starts with people who care. Your time, your kindness,
              and your support can help create meaningful change
              in communities.
            </p>

            <div className="join-actions">
              <a href="/volunteer" className="join-cta">
                Become a Volunteer
                <span className="join-cta-icon">
                  <ArrowUpRight size={19} />
                </span>
              </a>

              <a href="/csr" className="join-csr-link">
                <span>Explore CSR</span>
                <ArrowRight size={18} className="join-csr-arrow" />
              </a>
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          className="join-bottomline"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 1.1, delay: 0.3 }}
        />

      </div>
    </section>
  );
}