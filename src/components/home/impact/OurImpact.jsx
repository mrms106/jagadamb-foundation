
"use client";

import { motion, useInView, useMotionValue, useTransform, animate } from "framer-motion";
import { useEffect, useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import "./OurImpact.css";

const stats = [
  { value: 95, suffix: "K+", label: "Children reached through education and support" },
  { value: 150, suffix: "K+", label: "Volunteers contributing to change" },
  { value: 15, suffix: "+", label: "Communities reached through initiatives" },
];

function Counter({ value, suffix }) {
  const ref = useRef(null);
  const number = useMotionValue(0);
  const rounded = useTransform(number, (v) => Math.round(v));
  const inView = useInView(ref, { amount: 0.6, once: false });

  useEffect(() => {
    if (!inView) {
      number.set(0);
      return;
    }

    const controls = animate(number, value, {
      duration: 1.8,
      ease: [0.16, 1, 0.3, 1],
    });

    return () => controls.stop();
  }, [inView, value, number]);

  useEffect(() => {
    const unsubscribe = rounded.on("change", (v) => {
      if (ref.current) ref.current.textContent = `${v}${suffix}`;
    });
    return unsubscribe;
  }, [rounded, suffix]);

  return <span ref={ref} className="impact-number">0{suffix}</span>;
}

export default function ImpactStats() {
  return (
    <section className="impact-section" aria-labelledby="impact-title">
      <div className="impact-layout">

        {/* Documentary image */}
        <motion.div
          className="impact-photo"
          initial={{ opacity: 0, clipPath: "inset(12% 12% 12% 12%)" }}
          whileInView={{ opacity: 1, clipPath: "inset(0% 0% 0% 0%)" }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        >
          <img
            src="https://images.squarespace-cdn.com/content/v1/584fb58a725e254d6b0830a3/1542762756207-CEBPBZYBGKTC8SS2X3KN/1730%2BAzad%2BIndia_PWB_Ronbwilson_0360.jpg"
            alt="A rural Indian student learning to write on a classroom chalkboard"
            loading="lazy"
          />

          <div className="impact-photo-overlay" />

          <div className="impact-photo-label">
            <span className="impact-photo-dot" />
            EDUCATION · COMMUNITY · OPPORTUNITY
          </div>

          <div className="impact-photo-index">01 / IMPACT</div>
        </motion.div>

        {/* Content */}
        <div className="impact-panel">
          <motion.div
            className="impact-intro"
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ duration: 0.7 }}
          >
            <div className="impact-eyebrow">
              <span />
              OUR IMPACT
            </div>

            <h2 id="impact-title">
              Every number
              <br />
              <span>has a story.</span>
            </h2>

            <p className="impact-description">
              Behind every meaningful change is a person, a family,
              or a community finding new opportunities. We believe
              progress is measured not only in numbers, but in the
              lives those numbers represent.
            </p>
          </motion.div>

          <div className="impact-stats-grid">
            {stats.map((stat, index) => (
                <motion.div
                className={`impact-stat impact-stat-${index + 1}`}
                key={stat.label}
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.4 }}
                transition={{
                    duration: 0.65,
                    delay: index * 0.12,
                    ease: [0.22, 1, 0.36, 1],
                }}
                >
                <div className="impact-stat-number">
                    <Counter value={stat.value} suffix={stat.suffix} />
                </div>

                <p>{stat.label}</p>
                </motion.div>
            ))}
            </div>

          <motion.a
            href="/impact"
            className="impact-link"
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.5 }}
            transition={{ duration: 0.5, delay: 0.25 }}
          >
            Discover our impact
            <span><ArrowUpRight size={17} /></span>
          </motion.a>
        </div>
      </div>
    </section>
  );
}
