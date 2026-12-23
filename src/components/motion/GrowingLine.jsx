"use client";

import { useEffect, useRef, useState } from "react";
import {
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
} from "framer-motion";
import "./GrowingLine.css";

// How far down the screen the tip of the line stays while scrolling.
const TIP = 0.62;

/** A gently waving stem from top to bottom, inside a column 40 units wide. */
function stemPath(height) {
  const bend = 260;
  let path = "M20 0";
  for (let y = 0, side = 1; y < height; y += bend, side *= -1) {
    const end = Math.min(y + bend, height);
    path += ` Q${20 + side * 9} ${(y + end) / 2} 20 ${end}`;
  }
  return path;
}

/**
 * The saffron line that grows down the left edge of a page.
 * It starts as a seed below the first section, adds a leaf at every section
 * and ends in the sun from the logo. It is decoration only.
 */
export default function GrowingLine() {
  const ref = useRef(null);
  const [plant, setPlant] = useState(null);
  const reducedMotion = useReducedMotion();
  const { scrollY } = useScroll();
  const smoothY = useSpring(scrollY, { stiffness: 120, damping: 30 });

  // Find where the sections are, again whenever the page changes height.
  useEffect(() => {
    const main = ref.current.parentElement;
    const measure = () => {
      const [first, ...sections] = main.querySelectorAll(":scope > section");
      if (!sections.length || !main.offsetHeight) return;
      const start = first.offsetTop + first.offsetHeight;
      const last = sections.at(-1);
      const end = last.offsetTop + last.offsetHeight * 0.55;
      setPlant({
        start,
        height: Math.round(end - start),
        leaves: sections.slice(0, -1).map((section) =>
          Math.round(section.offsetTop - start + 70)
        ),
      });
    };
    const resize = new ResizeObserver(measure);
    resize.observe(main);
    return () => resize.disconnect();
  }, []);

  const grow = (scroll) => {
    const line = ref.current;
    if (!line || !plant) return;
    const top = line.parentElement.offsetTop + plant.start;
    const tip = reducedMotion
      ? plant.height
      : scroll + window.innerHeight * TIP - top;
    const grown = Math.max(0, Math.min(plant.height, tip));
    line.style.setProperty("--hidden", `${grown - plant.height}px`);
    line.querySelectorAll("[data-at]").forEach((part) =>
      part.toggleAttribute("data-on", grown >= Number(part.dataset.at))
    );
  };

  useMotionValueEvent(smoothY, "change", grow);
  useEffect(() => grow(scrollY.get()));

  return (
    <div
      ref={ref}
      className="growing-line"
      aria-hidden="true"
      style={plant ? { top: plant.start, height: plant.height } : undefined}
    >
      {plant && (
        <>
          <span className="line-seed" />
          <div className="line-window">
            <div className="line-stem">
              <svg
                viewBox={`0 0 40 ${plant.height}`}
                preserveAspectRatio="none"
              >
                <path d={stemPath(plant.height)} />
              </svg>
            </div>
          </div>
          {plant.leaves.map((y, index) => (
            <svg
              key={index}
              className={`line-leaf ${index % 2 ? "line-leaf-left" : ""}`}
              style={{ top: y }}
              data-at={y}
              viewBox="0 0 30 26"
            >
              <path d="M1 25C1 9 11 1 29 1C28 17 18 25 1 25Z" />
              <path className="line-vein" d="M1 25C8 17 14 12 22 7" />
            </svg>
          ))}
          <span className="line-sun" data-at={plant.height - 4} />
        </>
      )}
    </div>
  );
}
