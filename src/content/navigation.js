import { areas } from "./site";

// The menu, the footer and the sitemap all read this list.
export const pages = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Projects", href: "/projects" },
  { label: "Health", href: "/health" },
  { label: "Relief", href: "/relief" },
  { label: "CSR", href: "/csr" },
  { label: "Volunteer", href: "/volunteer" },
  { label: "Contact", href: "/contact" },
];

// The footer shows the same pages in two groups.
export const involvedPages = [
  { label: "Become a volunteer", href: "/volunteer" },
  { label: "Partner through CSR", href: "/csr" },
  { label: "Contact us", href: "/contact" },
];

export const explorePages = pages.filter(
  ({ href }) => !involvedPages.some((page) => page.href === href)
);

export const projectLinks = areas.map(({ id, title }) => ({
  label: title,
  href: `/projects#${id}`,
}));
