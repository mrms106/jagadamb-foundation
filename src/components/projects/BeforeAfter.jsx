"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useMotionValueEvent, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { MoveHorizontal } from "lucide-react";
import Heading from "@/components/motion/Heading";
import "./BeforeAfter.css";

/**
 * The Projects page's scroll moment: the before photo turns into the after
 * photo while scrolling, in both directions. Visitors can also drag it or use
 * the arrow keys. Without JavaScript the two photos sit side by side.
 */
export default function BeforeAfter({ title, before, after, small = false }) {
  const frame = useRef(null);
  const byHand = useRef(false);
  const [share, setShare] = useState(0);
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: frame,
    offset: ["center 78%", "center 38%"],
  });
  const progress = useSpring(scrollYProgress, { stiffness: 160, damping: 32 });

  const show = (percent) => {
    frame.current?.style.setProperty("--share", `${percent}%`);
    setShare(Math.round(percent));
  };

  useMotionValueEvent(progress, "change", (value) => {
    // After dragging, scrolling takes over again once the photo has passed.
    if (value <= 0.001 || value >= 0.999) byHand.current = false;
    if (!byHand.current && !reducedMotion) show(value * 100);
  });

  useEffect(() => {
    const percent = reducedMotion ? 50 : progress.get() * 100;
    frame.current.style.setProperty("--share", `${percent}%`);
  }, [progress, reducedMotion]);

  const sizes = small ? "(max-width: 700px) 90vw, 620px" : "(max-width: 1240px) 90vw, 1240px";

  return (
    <div className={`compare ${small ? "compare-small" : ""}`}>
      <Heading as="h3" text={title} className="compare-title" />
      <div ref={frame} className="compare-frame">
        <div className="compare-before">
          <Image src={before.image} alt={`Before: ${before.alt}`} fill sizes={sizes} />
          <span className="compare-label">Before</span>
        </div>
        <div className="compare-after">
          <div>
            <Image src={after.image} alt={`After: ${after.alt}`} fill sizes={sizes} />
            <span className="compare-label">After</span>
          </div>
        </div>
        <span className="compare-handle" aria-hidden="true">
          <MoveHorizontal size={22} />
        </span>
        <input
          type="range"
          min="0"
          max="100"
          value={share}
          aria-label={`${title}: how much of the after photo to show`}
          aria-valuetext={`${share}% after`}
          onChange={(event) => {
            byHand.current = true;
            show(Number(event.target.value));
          }}
        />
      </div>
    </div>
  );
}
