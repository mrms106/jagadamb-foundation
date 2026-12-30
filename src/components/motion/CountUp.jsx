"use client";

import { useEffect, useRef } from "react";
import { animate } from "framer-motion";
import { formatNumber } from "@/content/site";
import { watchView } from "./watchView";

/** Large numbers climb in round steps, so no false exact number is ever shown. */
const stepFor = (value) => 10 ** Math.max(0, Math.floor(Math.log10(value)) - 1);

/** Shows the real number in the HTML, and counts up to it each time it is seen. */
export default function CountUp({ value }) {
  const ref = useRef(null);

  useEffect(() => {
    const element = ref.current;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const step = stepFor(value);
    const show = (number) => {
      const shown = number >= value ? value : Math.floor(number / step) * step;
      element.textContent = formatNumber(shown);
    };

    let controls;
    const stopWatching = watchView(element, (isIn) => {
      controls?.stop();
      if (!isIn) return show(value);
      controls = animate(0, value, {
        duration: 1.3,
        ease: [0.3, 0.6, 0.5, 1],
        onUpdate: show,
      });
    });

    return () => {
      stopWatching();
      controls?.stop();
      show(value);
    };
  }, [value]);

  return <span ref={ref}>{formatNumber(value)}</span>;
}
