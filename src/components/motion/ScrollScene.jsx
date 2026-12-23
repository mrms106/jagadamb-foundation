"use client";

import { useCallback, useEffect, useRef } from "react";
import {
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
} from "framer-motion";
import "./motion.css";

/**
 * Ties its content to the scroll position, in both directions.
 *
 * - CSS can read --p, which runs from 0 to 1 while the scene passes the screen.
 * - Children with data-step get data-on one after another.
 *
 * from and to say when it starts and ends, as "scene edge, screen position".
 * With reduced motion the scene is simply shown finished.
 */
export default function ScrollScene({
  as: Tag = "div",
  from = "start 80%",
  to = "end 60%",
  className = "",
  children,
  ...rest
}) {
  const ref = useRef(null);
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: [from, to] });
  const progress = useSpring(scrollYProgress, { stiffness: 160, damping: 32 });

  const show = useCallback((value) => {
    const scene = ref.current;
    if (!scene) return;
    scene.style.setProperty("--p", value.toFixed(4));
    const steps = scene.querySelectorAll("[data-step]");
    steps.forEach((step, index) =>
      step.toggleAttribute("data-on", value >= (index + 0.35) / steps.length)
    );
  }, []);

  useMotionValueEvent(progress, "change", (value) => {
    if (!reducedMotion) show(value);
  });

  useEffect(() => {
    show(reducedMotion ? 1 : progress.get());
  }, [progress, reducedMotion, show]);

  return (
    <Tag ref={ref} className={`scene ${className}`} {...rest}>
      {children}
    </Tag>
  );
}
