"use client";

import { MotionConfig } from "framer-motion";

/** Makes every framer-motion animation follow the visitor's reduced-motion setting. */
export default function MotionProvider({ children }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
