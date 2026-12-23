"use client";

import { useEffect, useRef } from "react";
import { animate } from "framer-motion";
import { formatNumber } from "@/content/site";

/** Shows the real number in the HTML, then counts up to it once, when first seen. */
export default function CountUp({ value }) {
  const ref = useRef(null);
  const counted = useRef(false);

  useEffect(() => {
    const element = ref.current;
    if (counted.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const show = (number) => {
      element.textContent = formatNumber(Math.round(number));
    };

    let controls;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        counted.current = true;
        controls = animate(0, value, {
          duration: 1.6,
          ease: [0.16, 1, 0.3, 1],
          onUpdate: show,
        });
      },
      { threshold: 0.6 }
    );

    observer.observe(element);
    return () => {
      observer.disconnect();
      controls?.stop();
      show(value);
    };
  }, [value]);

  return <span ref={ref}>{formatNumber(value)}</span>;
}
