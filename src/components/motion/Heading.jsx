"use client";

import { Fragment, useEffect, useRef } from "react";
import { markInView, watchView } from "./watchView";
import "./motion.css";

/** "How we can *begin*" becomes [{word, accent}], with *starred* words accented. */
function toWords(text) {
  return text.split("*").flatMap((part, index) =>
    part
      .split(/\s+/)
      .filter(Boolean)
      .map((word) => ({ word, accent: index % 2 === 1 }))
  );
}

/**
 * A heading that appears line by line, every time it comes into view.
 * Put stars around the words to highlight: text="How we can *begin*".
 * Use onLoad for the first heading of a page, so it never waits for scripts.
 */
export default function Heading({
  as: Tag = "h2",
  text,
  onLoad = false,
  className = "title",
  ...rest
}) {
  const ref = useRef(null);

  useEffect(() => {
    const element = ref.current;

    // It has already played once, in CSS. Away hides it until it comes back.
    if (onLoad) {
      return watchView(element, (isIn) => {
        element.toggleAttribute("data-away", !isIn);
        if (!isIn) element.toggleAttribute("data-again", true);
      });
    }

    const words = [...element.querySelectorAll(".word")];

    // Words that sit on the same line move together.
    const findLines = () => {
      let line = -1;
      let lastTop = -Infinity;
      const tops = words.map((word) => word.offsetTop);
      words.forEach((word, index) => {
        if (tops[index] > lastTop + 12) {
          line += 1;
          lastTop = tops[index];
        }
        word.style.setProperty("--line", line);
      });
    };

    const resize = new ResizeObserver(findLines);
    resize.observe(element);
    const stop = markInView(element);
    return () => {
      resize.disconnect();
      stop();
    };
  }, [onLoad]);

  return (
    <Tag
      ref={ref}
      className={`${className} ${onLoad ? "lines-load" : "lines"}`}
      {...rest}
    >
      {toWords(text).map(({ word, accent }, index) => {
        const Word = accent ? "em" : "span";
        return (
          <Fragment key={index}>
            {index > 0 && " "}
            <span className="word" style={onLoad ? { "--line": index / 3 } : undefined}>
              <Word>{word}</Word>
            </span>
          </Fragment>
        );
      })}
    </Tag>
  );
}
