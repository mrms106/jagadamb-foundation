import Link from "next/link";
import { FiChevronDown } from "react-icons/fi";

/** A menu link. With children it becomes a button that opens a dropdown. */
export default function NavItem({
  label,
  href,
  links,
  turn,
  isActive,
  isExpanded,
  onToggle,
  onNavigate,
}) {
  const className = `nav-link ${isActive ? "active" : ""}`;

  if (!links) {
    return (
      <li style={{ "--turn": turn }}>
        <Link
          href={href}
          className={className}
          aria-current={isActive ? "page" : undefined}
          onClick={onNavigate}
        >
          {label}
        </Link>
      </li>
    );
  }

  return (
    <li
      className={`has-dropdown ${isExpanded ? "expanded" : ""}`}
      style={{ "--turn": turn }}
    >
      <button
        type="button"
        className={className}
        aria-expanded={isExpanded}
        onClick={onToggle}
      >
        {label}
        <FiChevronDown className="chevron" aria-hidden="true" />
      </button>
      <div className="dropdown">
        <ul>
          {[{ label: `All ${label.toLowerCase()}`, href }, ...links].map((link) => (
            <li key={link.href}>
              <Link href={link.href} onClick={onNavigate}>
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </li>
  );
}
