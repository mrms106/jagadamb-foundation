import "./ProjectNav.css";

/** Links to each area. The bar stays under the header while scrolling. */
export default function ProjectNav({ projects }) {
  return (
    <nav className="project-nav" aria-label="Project areas">
      <ul className="wrap">
        {projects.map(({ id, title }) => (
          <li key={id}>
            <a href={`#${id}`}>{title}</a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
