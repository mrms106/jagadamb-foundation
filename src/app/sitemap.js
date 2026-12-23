import { siteConfig } from "@/lib/seo";

const paths = ["", "/about", "/projects", "/csr", "/volunteer", "/contact"];

export default function sitemap() {
  return paths.map((path) => ({ url: `${siteConfig.url}${path}` }));
}
