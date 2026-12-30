"use client";

import { useEffect, useRef } from "react";
import { markInView } from "./watchView";
import "./motion.css";

/**
 * Plays an effect from motion.css every time the element comes into view.
 * effect: "sunrise" (photo opens), "rise" (moves up) or "rule" (line draws).
 * Everything is visible without JavaScript.
 */
export default function InView({
  as: Tag = "div",
  effect = "rise",
  delay = 0,
  className = "",
  children,
  ...rest
}) {
  const ref = useRef(null);

  useEffect(() => markInView(ref.current), []);

  return (
    <Tag
      ref={ref}
      className={`fx fx-${effect} ${className}`}
      style={{ "--delay": `${delay}ms` }}
      {...rest}
    >
      {children}
    </Tag>
  );
}
