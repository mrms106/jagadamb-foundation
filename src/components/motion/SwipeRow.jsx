"use client";

import { useEffect, useRef } from "react";
import { markInView } from "./watchView";
import "./SwipeRow.css";

/**
 * A list that becomes a row to swipe on phones. Larger screens show it as an
 * ordinary list, laid out by className.
 */
export default function SwipeRow({ className = "", children, ...rest }) {
  const row = useRef(null);
  const track = useRef(null);

  const showPosition = () => {
    const { scrollLeft, scrollWidth, clientWidth } = row.current;
    const room = scrollWidth - clientWidth;
    track.current.style.setProperty("--swipe", room > 1 ? scrollLeft / room : 0);
  };

  useEffect(() => {
    const element = row.current;

    // The keyboard can reach the row only while there is something to swipe.
    const resize = new ResizeObserver(() => {
      const canSwipe = element.scrollWidth > element.clientWidth + 1;
      if (canSwipe) element.tabIndex = 0;
      else element.removeAttribute("tabindex");
      track.current.toggleAttribute("data-still", !canSwipe);
    });
    resize.observe(element);
    const stop = markInView(element);
    return () => {
      resize.disconnect();
      stop();
    };
  }, []);

  return (
    <>
      <ul
        ref={row}
        className={`swipe-row ${className}`}
        onScroll={showPosition}
        {...rest}
      >
        {children}
      </ul>
      <span ref={track} className="swipe-track" aria-hidden="true" />
    </>
  );
}
