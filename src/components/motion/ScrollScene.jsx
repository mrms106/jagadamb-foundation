"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion, useScroll, useSpring } from "framer-motion";
import { watchView } from "./watchView";
import "./motion.css";

/** A step that is on the screen starts by itself after this many milliseconds. */
const PATIENCE = 900;

/**
 * Plays its content along with the scroll position.
 *
 * - CSS can read --p, which runs from 0 to 1 while the scene passes the screen.
 * - Children with data-step get data-on one after another.
 *
 * It plays every time. A step resets once it has left the screen, and the scene
 * starts again once all of it has. When the visitor scrolls back up to it, each
 * step plays as it appears.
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
  const progress = useSpring(0, { stiffness: 160, damping: 32 });

  useEffect(() => {
    const scene = ref.current;
    const steps = [...scene.querySelectorAll("[data-step]")];

    if (reducedMotion) {
      scene.style.setProperty("--p", 1);
      steps.forEach((step) => step.toggleAttribute("data-on", true));
      return;
    }

    const timers = new Map(); // the steps now on the screen
    let sceneIn = false;
    let fromAbove = false;
    let goal = 0;

    const show = () => {
      const value = progress.get();
      scene.style.setProperty("--p", value.toFixed(4));
      steps.forEach((step, index) => {
        const reached = fromAbove || value >= (index + 0.35) / steps.length;
        if (!timers.has(step)) step.removeAttribute("data-on");
        else if (reached) step.toggleAttribute("data-on", true);
      });
    };

    // Only forwards: nothing disappears again while it can be seen.
    const playTo = (value) => {
      if (!sceneIn || value <= goal) return;
      goal = value;
      progress.set(goal);
    };

    const stops = [
      progress.on("change", show),
      scrollYProgress.on("change", playTo),
      watchView(scene, (isIn, above) => {
        sceneIn = isIn;
        if (isIn) {
          playTo(fromAbove ? 1 : scrollYProgress.get());
        } else {
          fromAbove = above;
          goal = 0;
          progress.jump(0);
        }
        show();
      }),
      ...steps.map((step, index) =>
        watchView(step, (isIn) => {
          clearTimeout(timers.get(step));
          timers.delete(step);
          if (isIn) {
            const play = () => playTo((index + 1) / steps.length);
            timers.set(step, setTimeout(play, PATIENCE));
          }
          show();
        })
      ),
    ];

    show();
    return () => {
      stops.forEach((stop) => stop());
      timers.forEach(clearTimeout);
    };
  }, [progress, reducedMotion, scrollYProgress]);

  return (
    <Tag ref={ref} className={`scene ${className}`} {...rest}>
      {children}
    </Tag>
  );
}
