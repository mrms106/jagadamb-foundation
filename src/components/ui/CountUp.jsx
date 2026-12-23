"use client";

import { useEffect, useRef } from "react";
import { animate } from "framer-motion";
import { formatNumber } from "@/lib/site";

/** Shows the real number in the HTML, then counts up to it when first seen. */
export default function CountUp({ value }) {
  const ref = useRef(null);

  useEffect(() => {
    const element = ref.current;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const show = (number) => {
      element.textContent = formatNumber(Math.round(number));
    };

    let controls;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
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
