import { areas } from "./site";

// The menu, the footer and the sitemap all read this list.
export const pages = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Projects", href: "/projects" },
  { label: "CSR", href: "/csr" },
  { label: "Volunteer", href: "/volunteer" },
  { label: "Contact", href: "/contact" },
];

export const projectLinks = areas.map(({ id, title }) => ({
  label: title,
  href: `/projects#${id}`,
}));
