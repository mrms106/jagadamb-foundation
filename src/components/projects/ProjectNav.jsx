"use client";

import { useEffect, useRef, useState } from "react";
import "./ProjectNav.css";

/**
 * Links to each area. The bar stays under the header while scrolling and marks
 * the area on the screen.
 */
export default function ProjectNav({ projects }) {
  const listRef = useRef(null);
  const [current, setCurrent] = useState(null);

  useEffect(() => {
    // An area is current while it crosses a line in the upper part of the screen.
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach(({ target, isIntersecting }) =>
          setCurrent((id) => {
            if (isIntersecting) return target.id;
            return id === target.id ? null : id;
          })
        ),
      { rootMargin: "-35% 0px -64% 0px" }
    );
    projects.forEach(({ id }) => {
      const area = document.getElementById(id);
      if (area) observer.observe(area);
    });
    return () => observer.disconnect();
  }, [projects]);

  // On phones the row is wider than the screen, so bring the marked link along.
  useEffect(() => {
    const list = listRef.current;
    const link = list.querySelector("[aria-current]");
    if (!link) return;
    const { left, width } = link.getBoundingClientRect();
    const middle = left - list.getBoundingClientRect().left + width / 2;
    list.scrollBy({ left: middle - list.clientWidth / 2 });
  }, [current]);

  return (
    <nav className="project-nav" aria-label="Project areas">
      <ul className="wrap" ref={listRef}>
        {projects.map(({ id, title }) => (
          <li key={id}>
            <a href={`#${id}`} aria-current={current === id ? "location" : undefined}>
              {title}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
